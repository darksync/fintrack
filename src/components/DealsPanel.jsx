import { useState } from 'react'

const DEALS = [
  {
    title: 'Smart TV Samsung 55" 4K QLED - R$ 2.499 (antes R$ 3.799)',
    description: 'Tecnologia QLED, HDR10+, Tizen OS com apps integrados. Frete grátis para todo Brasil.',
    store: 'Magazine Luiza',
    link: 'https://www.magazineluiza.com.br',
    emoji: '📺',
    hoursAgo: 1,
  },
  {
    title: 'iPhone 15 128GB - R$ 3.699 no cartão (12x sem juros)',
    description: 'Chip A16 Bionic, câmera 48MP, Dynamic Island. Cores disponíveis: preto, branco, azul e rosa.',
    store: 'Americanas',
    link: 'https://www.americanas.com.br',
    emoji: '📱',
    hoursAgo: 2,
  },
  {
    title: 'Notebook Dell Inspiron i5 8GB 256GB SSD - R$ 2.299',
    description: 'Intel Core i5 12ª geração, tela 15.6" Full HD, Windows 11 incluso. Garantia de 1 ano.',
    store: 'Dell Store',
    link: 'https://www.dell.com/pt-br',
    emoji: '💻',
    hoursAgo: 3,
  },
  {
    title: 'Fone JBL Tune 510BT Bluetooth - R$ 149 (cupom FONE30)',
    description: 'Cancelamento de ruído, bateria 40h, dobrável e leve. Use o cupom FONE30 no checkout.',
    store: 'Kabum',
    link: 'https://www.kabum.com.br',
    emoji: '🎧',
    hoursAgo: 4,
  },
  {
    title: 'SSD Kingston 480GB SATA - R$ 189 com frete grátis',
    description: 'Leitura 500MB/s, gravação 450MB/s. Compatível com notebooks e desktops. Inclui software de migração.',
    store: 'Pichau',
    link: 'https://www.pichau.com.br',
    emoji: '💾',
    hoursAgo: 5,
  },
  {
    title: 'Cafeteira Nespresso Essenza Mini + 20 cápsulas - R$ 299',
    description: 'Kit especial com máquina compacta + seleção de 20 cápsulas variadas. Cores: preto e prata.',
    store: 'Shopee',
    link: 'https://shopee.com.br',
    emoji: '☕',
    hoursAgo: 6,
  },
  {
    title: 'Kindle 11ª geração 16GB - R$ 399 (40% off)',
    description: 'Tela 6" antirreflexo, luz ajustável, bateria para semanas. IPX8 à prova d\'água.',
    store: 'Amazon',
    link: 'https://www.amazon.com.br',
    emoji: '📚',
    hoursAgo: 8,
  },
  {
    title: 'Placa de Vídeo RTX 4060 8GB - R$ 1.899',
    description: 'NVIDIA GeForce RTX 4060, ray tracing, DLSS 3.0, ideal para 1080p ultra. Estoque limitado.',
    store: 'Kabum',
    link: 'https://www.kabum.com.br',
    emoji: '🖥️',
    hoursAgo: 10,
  },
  {
    title: 'Mochila JanSport 30L + cadeado de brinde - R$ 189',
    description: 'Modelo Superbreak, compartimento para notebook 15", alças acolchoadas, 10 cores disponíveis.',
    store: 'Netshoes',
    link: 'https://www.netshoes.com.br',
    emoji: '🎒',
    hoursAgo: 12,
  },
  {
    title: 'Monitor Gamer LG 24" 144Hz Full HD - R$ 849',
    description: 'Painel IPS, 1ms de resposta, FreeSync, entrada HDMI e DisplayPort. Suporte VESA.',
    store: 'Pichau',
    link: 'https://www.pichau.com.br',
    emoji: '🖥️',
    hoursAgo: 14,
  },
]

function timeAgo(hoursAgo) {
  if (hoursAgo < 1) return 'agora'
  if (hoursAgo === 1) return '1h atrás'
  if (hoursAgo < 24) return `${hoursAgo}h atrás`
  return `${Math.floor(hoursAgo / 24)}d atrás`
}

export default function DealsPanel({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)

  if (!open) return null

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', background: 'rgba(0,0,0,0.7)' }}
      onClick={onClose}
    >
      <div
        style={{ background: '#0f0f1a', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '42rem', height: '85vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 20 }}>🏷️</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>Promoções</span>
            <span style={{ fontSize: 11, background: 'rgba(167,139,250,0.15)', color: '#a78bfa', borderRadius: 999, padding: '2px 8px' }}>
              {DEALS.length} ofertas
            </span>
          </div>
          <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DEALS.map((deal, i) => (
            <div
              key={i}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 12, cursor: 'pointer', transition: 'background 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1.2 }}>{deal.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.9)', lineHeight: 1.4, marginBottom: 4 }}>
                    {deal.title}
                  </p>
                  {expanded === i && (
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, marginBottom: 8 }}>
                      {deal.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)', borderRadius: 4, padding: '2px 6px' }}>
                      {deal.store}
                    </span>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>{timeAgo(deal.hoursAgo)}</span>
                    <a
                      href={deal.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{ fontSize: 11, color: '#a78bfa', textDecoration: 'none', marginLeft: 'auto' }}
                    >
                      Ver oferta →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
