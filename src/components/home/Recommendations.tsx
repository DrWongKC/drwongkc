interface RecommendationItem {
  picture: string;
  name: string;
  url: string;
  title: string;
  date: string;
  relationship: string;
  text: string;
}

interface RecommendationsProps {
  recommendation: RecommendationItem[];
}

const Recommendations = ({ recommendation }: RecommendationsProps) => {
  return (
    <section className="section--page">
      <p className="rec-intro">
        While Britta and Adele offered genuine recommendations, I couldn't
        resist playfully including one from my other half, who should know me
        best, right? 😄
      </p>

      <div className="rec-list">
        {recommendation.map((item) => (
          <article key={item.url} className="rec-card">
            <div className="rec-card-top">
              <img className="rec-avatar" src={item.picture} alt={item.name} />
              <div className="rec-person">
                <div className="rec-name-row">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rec-name"
                  >
                    {item.name}
                  </a>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rec-linkedin-link"
                    aria-label={`${item.name} on LinkedIn`}
                  >
                    <img
                      className="rec-linkedin-icon"
                      height="20"
                      width="20"
                      src="https://img.icons8.com/?size=100&id=xuvGCOXi8Wyg&format=png&color=000000"
                      alt="LinkedIn"
                    />
                  </a>
                  <span className="rec-date">{item.date}</span>
                </div>
                <div className="rec-role">{item.title}</div>
                <div className="rec-relationship">{item.relationship}</div>
              </div>
            </div>

            <blockquote className="rec-quote">
              <span className="rec-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              {item.text}
            </blockquote>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
