// pages/BusinessInsights.js
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const BusinessInsights = () => {
  const insights = [
    {
      title: "Limited Online Visibility",
      description: "Your products may not be reaching a wide enough audience online, hindering sales growth.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATrq_f0b0I5g_paNiwFL2IAyZFe7VU8HZ97zG16R5RGrFD1PZD17Py5YvNNyXXDHNtzYYw4oGKPVh1mBcfaAGfr2xRX4H4Su7bPTjRutRKBYFvXbooOsvArnujqfM9Ko34nvNKzonXc4EnR76NOhBepq_zE7BealLnYs8F7G2a1XZ-7q9h0Q72HMTW_hEMg3TFd3v083S3B33hPfR6YGWIqH2U3h-cvlOjdtsEvb4nhzf6LBnugycaQX8uKrUHyHoJJ_AhwWRz-3E",
      action: "Learn More"
    },
    {
      title: "Inefficient Marketing",
      description: "Current marketing efforts might not be effectively targeting the right customers or maximizing ROI.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjqjH-kC-91zP-ZDEs9mpJJdlTC9GhJJTy7HQ60nRl7yOL--WFa4ZAJg58REUyxlQZCPgam16s0d1z08SDrRTehzv_qL2KbRFyvTzpCv6gyW4GPGMSNHKrjCp-suKkD15R2vUzpZ91qc93mPnSwC0X_2sSay-mXNwbDVS5w80D86YZrT0i6CCkf7b4K5KUih6dlbJA8_GPE80M4PJtaiCjPreCXdgeLrtklgFYtVW9zFOhmlBINYJ2JMp83qqJpvVrxe0pJr0ujtM",
      action: "Explore Solutions"
    },
    {
      title: "Storytelling Gap",
      description: "The unique stories behind your craft may not be effectively communicated to potential buyers.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCI4j4VTjl7NByE33b6ZLXd0nHaXJeNcBWPi56DDHOWUQCB0KmtFWCutgYVY9Jg5veLZ2MzGf2iG9HWAUnsItdnq1RzHjzFqakQ7oJgKwrBStUBnGYbUoO7WUY1YlVN2K3uk6K9BpoG9obMzK1j019CBLUTG4odRbKPHoD-SM5CDpaZ12ugZMOQ6jF6iAeQzmyZ1i3lwjanQEtJqPHxCrI_GnhN8rA76Hcw2ZIpgTBrcuenJxYdNnUiU_aqcjYXCTHxcKq0sMdEiSQ",
      action: "Craft Your Story"
    },
    {
      title: "Market Trend Adaptation",
      description: "Keeping up with evolving market trends and consumer preferences can be challenging for artisans.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJJjx9zxrFjmeGg3WfpgxaNmUBoeKw4KPHs1L_dzOUKz6oqX91jd7AoBZPI-HtABJah-LWxlqsI4Lqx7qf9GJkmMmAejj32JL4nBlPI-sFgPQUEjG6Mojl9nBctd2kiTPCixUEz4iFPeY-sjC7W-b3qVaW7D9gcuJ4OuabfHJ_A3OMzjWKqLapvLFXgaAgCCUUR6eLO1aQneHWUymS6hw92tQGovQZAYT8JutkdI37vzCRL7I7meJlXage9-ybK3hU_NUbyM4D_9g",
      action: "See Trends"
    },
    {
      title: "Operational Bottlenecks",
      description: "Inefficiencies in production, inventory, or logistics may be impacting your business growth.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwTsSJG03ZknKGNNpbvzy5CjEXS7rQ3Q5Oe0Kqg3QJMmOYeMI6toLOo2ZIqoUGP2R40ifk25vQOcHERyNG0RMrFRWtPuClww3xB8ziDBKrDrkCwo5Z4w92hO_edzDgnSJz41vWTbqoysUyFHclWkDepDkVzjWKE9YBOqygmU34H7kKXRrPPpC_xKUMYEcmUnJMKoEKWyxLjOB0vSWhgKswftRfXDIJRYewHnVGxhilzRo75q9MAEwhPvJlyXFE8QEbr97UbSiF9fU",
      action: "Optimize Now"
    }
  ];

  return (
    <div className="relative flex size-full min-h-screen flex-col text-[var(--text-primary)] group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header variant="insights" />
        
        <main className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-12">
          <div className="layout-content-container flex flex-col max-w-5xl flex-1">
            <div className="flex flex-col gap-4 text-center mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                AI-Identified Business Problems
              </h1>
              <p className="text-[var(--text-secondary)] text-base sm:text-lg px-4">
                Based on your profile and market analysis, we've identified potential challenges you might face.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {insights.map((insight, index) => (
                <div key={index} className="flex flex-col rounded-lg bg-[var(--card-background)] shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                  <div className="h-48 overflow-hidden">
                    <img 
                      alt={insight.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      src={insight.image}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg sm:text-xl font-bold mb-2">{insight.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm mb-4 flex-grow">
                      {insight.description}
                    </p>
                    <a className="font-bold text-[var(--primary-color)] self-start group-hover:underline" href="#">
                      {insight.action} 
                      <span className="material-symbols-outlined text-sm align-middle ml-1">arrow_forward</span>
                    </a>
                  </div>
                </div>
              ))}
              
              <div className="paisley-border flex items-center justify-center p-6 min-h-[365px] group">
                <div className="card-content flex flex-col items-center justify-center text-center p-8 rounded-lg bg-[var(--card-background)] h-full w-full">
                  <div className="bg-[var(--secondary-color)]/50 rounded-full p-3 mb-4">
                    <span className="material-symbols-outlined text-4xl text-[var(--primary-color)]">auto_awesome</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Discover More</h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-4">
                    Let our AI find more opportunities tailored just for you.
                  </p>
                  <Link to="/action-steps">
                    <button className="bg-[var(--primary-color)] text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-all">
                      Analyze My Shop
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BusinessInsights;
