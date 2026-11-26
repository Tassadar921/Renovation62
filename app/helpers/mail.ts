import env from '#start/env';

export const SITE_NAME = 'Solutions de Travaux et de Bricolage';

/**
 * Props shared by every email (see resources/views/components/email/layout.edge).
 */
export const emailLayoutProps = () => ({
    siteName: SITE_NAME,
    // PNG (not SVG, which most email clients do not display), with an absolute URL
    logoUrl: `${env.get('APP_URL')}/icons/web-app-manifest-192x192.png`,
});
