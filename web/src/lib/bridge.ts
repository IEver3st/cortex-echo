declare global {
  interface Window {
    GetParentResourceName?: () => string;
  }
}

export const isNui = () => typeof window.GetParentResourceName === 'function';

export async function post(name: string, body: Record<string, unknown> = {}): Promise<boolean> {
  if (!isNui()) {
    window.dispatchEvent(new CustomEvent('echo:post', { detail: { name, body } }));
    return true;
  }
  try {
    const response = await fetch(`https://${window.GetParentResourceName!()}/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(body),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function handshake(): () => void {
  let attempts = 0;
  let timer = 0;
  const attempt = async () => {
    attempts += 1;
    if ((await post('ready')) || attempts >= 40) return;
    timer = window.setTimeout(attempt, 500);
  };
  void attempt();
  return () => window.clearTimeout(timer);
}
