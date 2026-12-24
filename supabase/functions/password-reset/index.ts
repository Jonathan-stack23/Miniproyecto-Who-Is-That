// =============================================================================
// EDGE FUNCTION: password-reset
// -----------------------------------------------------------------------------
// Genera el ENLACE SEGURO de recuperación de contraseña con la Admin API de
// Supabase (requiere la clave "service_role", que solo vive aquí en el servidor)
// y lo envía por correo usando EmailJS.
//
// ¿Por qué hace falta esta función?
//   EmailJS solo ENVÍA correos; no puede generar enlaces de recuperación.
//   Y el cliente (web/móvil) no puede firmar enlaces por seguridad. Por eso
//   el enlace se crea con service_role aquí y EmailJS solo lo transporta.
//
// SECRETOS NECESARIOS (se configuran en Supabase, NO en el código):
//   EMAILJS_SERVICE_ID    -> EmailJS > Email Services > Service ID
//   EMAILJS_TEMPLATE_ID   -> EmailJS > Email Templates > Template ID
//   EMAILJS_PUBLIC_KEY    -> EmailJS > Account > General > Public Key
//   EMAILJS_PRIVATE_KEY   -> EmailJS > Account > General > Private Key
//   SITE_URL              -> (opcional) página web que abrirá el enlace
//
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los inyecta Supabase automáticamente.
//
// DESPLIEGUE:
//   supabase secrets set EMAILJS_SERVICE_ID=... EMAILJS_TEMPLATE_ID=... \
//     EMAILJS_PUBLIC_KEY=... EMAILJS_PRIVATE_KEY=... SITE_URL=https://who-is-that.netlify.app
//   supabase functions deploy password-reset --no-verify-jwt
// =============================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
}

Deno.serve(async (req) => {
    // El navegador primero pregunta con OPTIONS (CORS).
    if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

    try {
        const { email, redirectTo } = await req.json().catch(() => ({}));
        if (!email || typeof email !== 'string') {
            return json({ error: 'El email es obligatorio' }, 400);
        }

        const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
        const SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
        const admin = createClient(SUPABASE_URL, SERVICE_ROLE, {
            auth: { autoRefreshToken: false, persistSession: false },
        });

        // Página a la que irá el usuario tras verificar el enlace (por defecto: la web).
        const siteUrl = redirectTo || Deno.env.get('SITE_URL') || 'https://who-is-that.netlify.app';

        // 1) Generamos el enlace de recuperación.
        const { data, error } = await admin.auth.admin.generateLink({
            type: 'recovery',
            email,
            options: { redirectTo: siteUrl },
        });

        // Si el correo no existe, NO lo revelamos (evita filtrar cuentas).
        if (error) {
            return json({ ok: true });
        }

        const actionLink = data?.properties?.action_link;

        // 2) Lo enviamos por EmailJS.
        const serviceId = Deno.env.get('EMAILJS_SERVICE_ID');
        const templateId = Deno.env.get('EMAILJS_TEMPLATE_ID');
        const publicKey = Deno.env.get('EMAILJS_PUBLIC_KEY');
        const privateKey = Deno.env.get('EMAILJS_PRIVATE_KEY');

        if (!serviceId || !templateId || !publicKey) {
            return json({ error: 'Faltan secretos de EmailJS en el servidor' }, 500);
        }

        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                service_id: serviceId,
                template_id: templateId,
                user_id: publicKey,
                accessToken: privateKey,
                template_params: {
                    to_email: email,
                    app_name: 'Adivina Quién Smash Bros',
                    reset_link: actionLink,
                },
            }),
        });

        if (!res.ok) {
            const detail = await res.text().catch(() => '');
            return json({ error: 'EmailJS rechazó el envío', detail }, 502);
        }

        return json({ ok: true });
    } catch (e) {
        return json({ error: String(e) }, 500);
    }
});
