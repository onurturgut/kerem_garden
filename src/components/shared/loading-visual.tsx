export function LoadingVisual() {
  return (
    <main className="garden-loading" role="status" aria-live="polite" aria-label="Site yükleniyor">
      <div className="garden-loading-backdrop" aria-hidden="true" />
      <div className="garden-loading-content">
        <div className="garden-loading-scene">
          <img
            className="garden-loading-logo"
            src="/kerem-garden-logo.png"
            alt=""
            width="512"
            height="512"
          />
        </div>
        <p className="garden-loading-label">Yükleniyor…</p>
        <div className="garden-loading-track" aria-hidden="true">
          <span />
        </div>
      </div>
    </main>
  );
}
