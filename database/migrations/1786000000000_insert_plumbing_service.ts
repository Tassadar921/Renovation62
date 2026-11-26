import { BaseSchema } from '@adonisjs/lucid/schema';
import cache from '@adonisjs/cache/services/main';
import { SERVICES_CACHE_KEY } from '#repositories/service_repository';
import { defaultServices } from '#database/data/default_services';

const TITLE = 'Plomberie';

export default class extends BaseSchema {
    protected tableName = 'services';

    async up(): Promise<void> {
        this.defer(async (db) => {
            const exists = await db.from(this.tableName).where('title', TITLE).first();
            if (exists) return;

            const { title, icon, summary, description, features } = defaultServices.find((service) => service.title === TITLE)!;
            const last = await db.from(this.tableName).max('position as max').first();

            // Appended after the existing services so a custom order set in the BO is kept
            await db.table(this.tableName).insert({ title, icon, summary, description, features: features.join('\n'), position: (last?.max ?? 0) + 1, created_at: new Date() });

            // Written outside the repository, so its cache must be invalidated here
            await cache.delete({ key: SERVICES_CACHE_KEY });
        });
    }

    async down(): Promise<void> {
        await this.db.from(this.tableName).where('title', TITLE).delete();
        await cache.delete({ key: SERVICES_CACHE_KEY });
    }
}
