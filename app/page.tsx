'use client'

import { useState } from 'react'

export default function Home() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null)

  const capabilities = [
    {
      icon: "💻",
      title: "Développement Web",
      skills: [
        "Applications Next.js, React, Vue.js",
        "HTML, CSS, JavaScript/TypeScript",
        "API REST et GraphQL",
        "Design responsive et moderne",
        "Optimisation des performances"
      ]
    },
    {
      icon: "🔧",
      title: "Gestion de Code",
      skills: [
        "Lecture et édition de fichiers",
        "Recherche dans le code (grep, glob)",
        "Refactoring et optimisation",
        "Commits Git et pull requests",
        "Debugging et correction de bugs"
      ]
    },
    {
      icon: "🗄️",
      title: "Bases de Données",
      skills: [
        "SQL (PostgreSQL, MySQL, SQLite)",
        "Supabase (création, migrations)",
        "Design de schémas",
        "Requêtes complexes",
        "Optimisation de performances"
      ]
    },
    {
      icon: "⚡",
      title: "DevOps & Déploiement",
      skills: [
        "Déploiement sur Vercel",
        "Configuration Docker",
        "Scripts Bash automatisés",
        "CI/CD et workflows",
        "Monitoring et logs"
      ]
    },
    {
      icon: "🎨",
      title: "Design & UI/UX",
      skills: [
        "Interfaces modernes et intuitives",
        "Animations CSS",
        "Design systems",
        "Accessibilité (a11y)",
        "Expérience utilisateur optimale"
      ]
    },
    {
      icon: "🤖",
      title: "Intelligence & Automatisation",
      skills: [
        "Analyse de code et documentation",
        "Génération de tests",
        "Planification de tâches complexes",
        "Recherche et résolution de problèmes",
        "Edge Functions et serverless"
      ]
    }
  ]

  const demos = [
    {
      id: "code",
      title: "📝 Analyse de Code",
      description: "Je peux lire, comprendre et modifier n'importe quel code source"
    },
    {
      id: "search",
      title: "🔍 Recherche Avancée",
      description: "Recherche de patterns, fichiers et fonctions dans tout le projet"
    },
    {
      id: "build",
      title: "🏗️ Build & Deploy",
      description: "Construction, tests et déploiement automatisés"
    },
    {
      id: "database",
      title: "💾 Gestion BDD",
      description: "Création de tables, migrations et requêtes SQL optimisées"
    },
    {
      id: "git",
      title: "🌿 Git Workflow",
      description: "Commits intelligents, branches, merges et pull requests"
    },
    {
      id: "api",
      title: "🔌 APIs & Services",
      description: "Intégration d'APIs, edge functions et services web"
    }
  ]

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Mes Capacités</h1>
        <p>Assistant de développement IA complet - Claude Code</p>
      </header>

      <div className="grid">
        {capabilities.map((capability, index) => (
          <div
            key={index}
            className="card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="card-icon">{capability.icon}</span>
            <h2>{capability.title}</h2>
            <ul>
              {capability.skills.map((skill, idx) => (
                <li key={idx}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="demo-section">
        <h2>💡 Exemples d'Actions que Je Peux Faire</h2>
        <div className="demo-grid">
          {demos.map((demo) => (
            <div
              key={demo.id}
              className="demo-item"
              onClick={() => setActiveDemo(activeDemo === demo.id ? null : demo.id)}
              style={{
                background: activeDemo === demo.id
                  ? 'rgba(255, 255, 255, 0.25)'
                  : 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3>{demo.title}</h3>
              <p>{demo.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-section" style={{ marginTop: '2rem' }}>
        <h2>🌟 Fonctionnalités Avancées</h2>
        <div className="grid" style={{ marginTop: '1.5rem' }}>
          <div className="card">
            <h2>🧠 Planification Intelligente</h2>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
              Je décompose les tâches complexes en étapes gérables, avec suivi en temps réel de la progression.
            </p>
          </div>
          <div className="card">
            <h2>📚 Documentation</h2>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
              Génération automatique de documentation technique, READMEs et guides d'utilisation.
            </p>
          </div>
          <div className="card">
            <h2>🔒 Sécurité</h2>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
              Analyse de sécurité, détection de vulnérabilités et meilleures pratiques de développement.
            </p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>✨ Cette application elle-même a été créée instantanément pour démontrer mes capacités ✨</p>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
          Propulsé par Claude Code - Votre assistant de développement IA
        </p>
      </footer>
    </div>
  )
}
