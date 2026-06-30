const $ = (id) => document.getElementById(id);

function hashText(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function pick(seed, list) {
  const n = parseInt(hashText(seed), 16);
  return list[n % list.length];
}

function shortenAddress(address) {
  if (!address) return '—';
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function getInjectedProvider() {
  if (typeof window === 'undefined') return null;
  return window.ethereum || null;
}

function setWalletState({ status, account, chainId }) {
  $('walletStatus').textContent = status;
  $('walletAccount').textContent = account ? shortenAddress(account) : '—';
  $('walletAccount').title = account || '';
  $('walletChain').textContent = chainId || '—';
}

async function refreshWalletState(provider) {
  const [accounts, chainId] = await Promise.all([
    provider.request({ method: 'eth_accounts' }),
    provider.request({ method: 'eth_chainId' })
  ]);
  setWalletState({
    status: accounts.length ? 'Connected' : 'MetaMask available',
    account: accounts[0],
    chainId
  });
}

async function connectWallet() {
  const provider = getInjectedProvider();
  if (!provider) {
    setWalletState({ status: 'MetaMask not detected' });
    window.open('https://metamask.io/download/', '_blank', 'noopener,noreferrer');
    return;
  }

  $('connectWallet').disabled = true;
  $('walletStatus').textContent = 'Waiting for MetaMask…';
  try {
    const accounts = await provider.request({ method: 'eth_requestAccounts' });
    const chainId = await provider.request({ method: 'eth_chainId' });
    setWalletState({ status: 'Connected', account: accounts[0], chainId });
  } catch (error) {
    setWalletState({ status: error?.message || 'Connection rejected' });
  } finally {
    $('connectWallet').disabled = false;
  }
}

function bindWalletEvents() {
  const provider = getInjectedProvider();
  if (!provider) {
    setWalletState({ status: 'MetaMask not detected' });
    return;
  }

  refreshWalletState(provider).catch(() => setWalletState({ status: 'MetaMask available' }));
  provider.on?.('accountsChanged', (accounts) => {
    setWalletState({
      status: accounts.length ? 'Connected' : 'Disconnected',
      account: accounts[0],
      chainId: $('walletChain').textContent
    });
  });
  provider.on?.('chainChanged', (chainId) => {
    setWalletState({
      status: $('walletStatus').textContent,
      account: $('walletAccount').title,
      chainId
    });
  });
}

function runAgent({ prompt, task, salt }) {
  const connectedAccount = $('walletAccount').title;
  const walletContext = connectedAccount ? `Wallet context: ${shortenAddress(connectedAccount)} on ${$('walletChain').textContent}` : 'Wallet context: no wallet connected';
  const runId = `0x${hashText(`${salt}:${task}:${connectedAccount}:${Date.now()}`)}`;
  const strategy = pick(task + salt, ['prove useful inference on-chain', 'minimize trust assumptions', 'ship a narrow user workflow', 'separate wallet actions from browser state']);
  const risk = pick(prompt + task, ['key management', 'oracle freshness', 'executor availability', 'cost predictability', 'UX around async callbacks']);
  const opportunity = pick(salt + prompt, ['autonomous research briefs', 'agent-owned vault monitoring', 'AI-native governance copilots', 'verifiable prediction workflows']);

  return [
    `Sovereign Agent Run: ${runId}`,
    walletContext,
    '',
    `Task: ${task}`,
    '',
    'Local reasoning brief:',
    `• Best immediate strategy: ${strategy}.`,
    `• Strong opportunity: ${opportunity}.`,
    `• Primary risk to mitigate: ${risk}.`,
    '• Recommended next action: prototype the UI locally, then connect a Ritual consumer contract and server-side transaction relay only when you are ready for testnet.',
    '',
    'Execution mode: browser-local deterministic agent',
    'External API calls: none',
    'Secrets required: none for this Vercel demo',
    'Wallet provider: MetaMask injected EIP-1193 provider when connected'
  ].join('\n');
}

$('connectWallet').addEventListener('click', connectWallet);
bindWalletEvents();

$('run').addEventListener('click', () => {
  $('status').textContent = 'running';
  $('output').textContent = 'Preparing local sovereign agent run...';
  setTimeout(() => {
    $('output').textContent = runAgent({
      prompt: $('prompt').value.trim(),
      task: $('task').value.trim(),
      salt: $('salt').value.trim() || 'ritual-local-agent'
    });
    $('status').textContent = 'complete';
  }, 350);
});
