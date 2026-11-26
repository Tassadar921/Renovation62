import vine from '@vinejs/vine';

export const updateSettingsValidator = vine.create({
    phone: vine
        .string()
        .trim()
        .maxLength(20)
        .regex(/^\+?[0-9 .()-]{6,20}$/)
        .optional()
        .nullable(),
    email: vine.string().trim().maxLength(255).email().optional().nullable(),
    facebook: vine
        .string()
        .trim()
        .maxLength(255)
        .url({ require_protocol: true, protocols: ['https'] })
        .regex(/^https:\/\/(www\.|m\.|web\.)?(facebook\.com|fb\.com)\/.+/)
        .optional()
        .nullable(),
    // Google Business Profile: share links (g.page, maps.app.goo.gl, share.google) or a Google Maps URL
    google: vine
        .string()
        .trim()
        .maxLength(255)
        .url({ require_protocol: true, protocols: ['https'] })
        .regex(/^https:\/\/(g\.page|maps\.app\.goo\.gl|goo\.gl\/maps|share\.google|business\.google\.com|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\/.+/)
        .optional()
        .nullable(),
});
