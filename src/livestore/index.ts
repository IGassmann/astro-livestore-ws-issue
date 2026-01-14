import LiveStoreWorker from "@/livestore/livestore.worker?worker";
import { schema } from "@/livestore/schema";
import { makePersistedAdapter } from '@livestore/adapter-web';
import LiveStoreSharedWorker from "@livestore/adapter-web/shared-worker?sharedworker";
import { storeOptions, StoreRegistry } from '@livestore/livestore';
import { unstable_batchedUpdates as batchUpdates } from 'react-dom';

const adapter = makePersistedAdapter({
  storage: { type: "opfs" },
  worker: LiveStoreWorker,
  sharedWorker: LiveStoreSharedWorker,
});

export const storeRegistry = new StoreRegistry({
  defaultOptions: {
    batchUpdates,
  },
});

export const likesStoreOptions = (likeSlug: string) => storeOptions({
  storeId: `likes-${likeSlug}`,
  schema,
  adapter,
});
