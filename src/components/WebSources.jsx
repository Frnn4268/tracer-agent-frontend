export default function WebSources({ metadata }) {
  if (!metadata?.web_sources?.length) {
    return null;
  }

  return (
    <div className="sources-panel">
      <div className="sources-title">Fuentes consultadas</div>
      <div className="source-list">
        {metadata.web_sources.map((source) => (
          <div className="source-item" key={`${source.url}-${source.title}`}>
            <a href={source.url} target="_blank" rel="noreferrer noopener">
              {source.title}
            </a>
            <span className="source-domain">{source.domain}</span>
          </div>
        ))}
      </div>
    </div>
  );
}