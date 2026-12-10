'use client';

// Next.js 15 disallows `ssr: false` dynamic imports inside Server Components,
// so the client-only components are wrapped here and imported by the pages.
import dynamic from 'next/dynamic';

export const ProjectSessions = dynamic(
  () => import('@/app/ui/dashboard/project/project-sessions'),
  { ssr: false },
);

export const ProjectDevices = dynamic(
  () => import('@/app/ui/dashboard/project/devices'),
  { ssr: false },
);

export const ApiKeysTable = dynamic(
  () => import('@/app/ui/dashboard/project/api-keys'),
  { ssr: false },
);
