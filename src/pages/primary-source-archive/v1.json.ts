import archive from '../../data/archives/primary-sources-v1.json';
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify(archive, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
