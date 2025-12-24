import Link from 'next/link'
import { Phone, Heart, AlertTriangle, Activity, Users as UsersIcon, BookOpen } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function ResourcesPage() {
  const resources = [
    {
      category: 'Crisis Support',
      items: [
        {
          title: 'National Suicide Prevention Lifeline',
          description: '24/7 free and confidential support for people in distress',
          contact: '988',
          link: 'https://988lifeline.org/',
          color: 'red'
        },
        {
          title: 'Crisis Text Line',
          description: 'Text-based crisis intervention service',
          contact: 'Text HOME to 741741',
          link: 'https://www.crisistextline.org/',
          color: 'red'
        },
        {
          title: 'Emergency Services',
          description: 'For immediate life-threatening situations',
          contact: '911',
          link: '#',
          color: 'red'
        }
      ]
    },
    {
      category: 'Mental Health Organizations',
      items: [
        {
          title: 'National Alliance on Mental Illness (NAMI)',
          description: 'Support, education, and advocacy for people with mental illness',
          contact: '1-800-950-NAMI (6264)',
          link: 'https://www.nami.org/',
          color: 'blue'
        },
        {
          title: 'MentalHealth.gov',
          description: 'Official U.S. government information on mental health',
          contact: 'Information and resources',
          link: 'https://www.mentalhealth.gov/',
          color: 'blue'
        },
        {
          title: 'Psychology Today',
          description: 'Find therapists, psychiatrists, and treatment centers',
          contact: 'Directory service',
          link: 'https://www.psychologytoday.com/',
          color: 'blue'
        }
      ]
    },
    {
      category: 'Self-Help Resources',
      items: [
        {
          title: 'Headspace',
          description: 'Meditation and mindfulness app for mental wellness',
          contact: 'Mobile app',
          link: 'https://www.headspace.com/',
          color: 'green'
        },
        {
          title: 'Calm',
          description: 'Sleep, meditation, and relaxation app',
          contact: 'Mobile app',
          link: 'https://www.calm.com/',
          color: 'green'
        },
        {
          title: 'BetterHelp',
          description: 'Online therapy platform connecting you with licensed therapists',
          contact: 'Online platform',
          link: 'https://www.betterhelp.com/',
          color: 'green'
        }
      ]
    },
    {
      category: 'Educational Resources',
      items: [
        {
          title: 'Depression and Bipolar Support Alliance',
          description: 'Educational resources and support groups',
          contact: '1-800-826-3632',
          link: 'https://www.dbsalliance.org/',
          color: 'purple'
        },
        {
          title: 'Anxiety and Depression Association of America',
          description: 'Information, resources, and support for anxiety and depression',
          contact: '240-485-1001',
          link: 'https://adaa.org/',
          color: 'purple'
        },
        {
          title: 'Mental Health America',
          description: 'Promotes mental health and prevents mental illness',
          contact: '1-800-969-6642',
          link: 'https://www.mhanational.org/',
          color: 'purple'
        }
      ]
    }
  ]

  const getColorClasses = (color) => {
    const colorMap = {
      red: 'bg-red-100 text-red-600 border-red-200',
      blue: 'bg-blue-100 text-blue-600 border-blue-200',
      green: 'bg-green-100 text-green-600 border-green-200',
      purple: 'bg-purple-100 text-purple-600 border-purple-200'
    }
    return colorMap[color] || 'bg-gray-100 text-gray-600 border-gray-200'
  }

  return (
    <div className="min-h-screen bg-app-gradient">
      <SiteHeader />

      <div className="max-w-6xl mx-auto px-6 py-12 pt-28">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-default mb-4">
            Mental Health Resources
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
            Find support, information, and professional help. Remember, you&apos;re not alone, 
            and there are people ready to help you on your mental health journey.
          </p>
        </div>

        {/* Crisis Support Banner */}
        <div className="glass-card p-8 mb-12 shadow-medium border-l-4 border-[var(--primary-teal)]">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">In Crisis?</h2>
          </div>
          <p className="text-muted mb-4 leading-relaxed">
            If you&apos;re experiencing thoughts of self-harm or are in immediate danger, 
            please reach out for help right away. You matter, and there are people who care about you.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card p-4 hover-scale">
              <h3 className="font-semibold text-default mb-1">Suicide Prevention Lifeline</h3>
              <p className="text-[var(--primary-teal)] font-bold text-lg">988</p>
            </div>
            <div className="glass-card p-4 hover-scale">
              <h3 className="font-semibold text-default mb-1">Crisis Text Line</h3>
              <p className="text-[var(--primary-teal)] font-bold text-lg">Text HOME to 741741</p>
            </div>
            <div className="glass-card p-4 hover-scale">
              <h3 className="font-semibold text-default mb-1">Emergency Services</h3>
              <p className="text-[var(--primary-teal)] font-bold text-lg">911</p>
            </div>
          </div>
        </div>

        {/* Resources by Category */}
        <div className="space-y-12">
          {resources.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-semibold text-default mb-6">{category.category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="glass-card p-6 hover-scale shadow-medium hover:shadow-large transition-all duration-300">
                    <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mb-4 shadow-user">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-semibold text-default mb-2">{item.title}</h3>
                    <p className="text-muted text-sm mb-4 leading-relaxed">{item.description}</p>
                    
                    <div className="mb-4">
                      <p className="text-sm text-muted mb-1">Contact:</p>
                      <p className="font-medium text-default">{item.contact}</p>
                    </div>
                    
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm hover-scale inline-block"
                    >
                      Visit Website →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Self-Care Tips */}
        <div className="mt-16 glass-card p-8 shadow-medium">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mr-4 shadow-user">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-default">Self-Care Strategies</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3">Practice Mindfulness</h3>
              <p className="text-muted text-sm leading-relaxed">
                Take time each day to be present and aware of your thoughts and feelings without judgment.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3">Stay Connected</h3>
              <p className="text-muted text-sm leading-relaxed">
                Maintain relationships with friends and family. Social support is crucial for mental health.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3">Physical Activity</h3>
              <p className="text-muted text-sm leading-relaxed">
                Regular exercise can help reduce symptoms of depression and anxiety.
              </p>
            </div>
            
            <div className="glass-card p-6 hover-scale">
              <h3 className="font-semibold text-default mb-3">Healthy Sleep</h3>
              <p className="text-muted text-sm leading-relaxed">
                Prioritize good sleep hygiene and maintain a regular sleep schedule.
              </p>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-12 glass-card p-6 shadow-medium">
          <div className="flex items-start">
            <div className="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 gradient-accent shadow-user">
              <AlertTriangle className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-default mb-2">Important Information</h3>
              <p className="text-muted text-sm leading-relaxed">
                These resources are provided for informational purposes only. Swasthyaparivaaran is not affiliated with 
                any of these organizations. Always consult with healthcare professionals for personalized medical advice.
              </p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}

