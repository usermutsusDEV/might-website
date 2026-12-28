import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, NavLink, useLocation } from 'react-router-dom'
import { currentRelease, releases } from './releases'
import './styles.css'

const Logo = () => <img className="logo-mark" src={`${import.meta.env.BASE_URL}might-logo.png`} alt="Might" />

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className="header"><Link className="brand" to="/"><Logo /><span>Might</span></Link>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? '×' : '☰'}</button>
    <nav className={open ? 'open' : ''}>
      <NavLink to="/">Home</NavLink><NavLink to="/features">Features</NavLink><NavLink to="/changelog">Changelog</NavLink><NavLink to="/about">About</NavLink>
      <Link className="nav-download" to="/download">Download</Link>
    </nav>
  </header>
}

function DownloadButton({ download, primary = false }) {
  return <a className={primary ? 'button primary' : 'button'} href={download.url} download={download.file}><span>{download.icon}</span><span>Download for {download.platform}<small>{download.detail}</small></span></a>
}

const Orbit = () => <div className="browser-art" aria-hidden="true"><div className="glow"></div><div className="browser-window"><div className="browser-top"><i></i><i></i><i></i><span>might://newtab</span></div><div className="browser-body"><div className="art-logo"><Logo /></div><div className="searchline">Search the web, your way <b>↵</b></div><div className="art-cards"><span></span><span></span><span></span></div></div></div><div className="orbit o1"></div><div className="orbit o2"></div></div>

function Home() { const win = currentRelease.downloads[0]; const android = currentRelease.downloads.find(d => d.platform === 'Android'); return <><section className="hero"><div className="hero-copy"><p className="eyebrow">THE BROWSER, REIMAGINED</p><h1>Browse with <em>intent.</em></h1><p className="lede">Might brings powerful search, thoughtful intelligence, and a calmer web into one beautifully focused browser.</p><div className="actions"><DownloadButton download={win} primary />{android && <DownloadButton download={android} />}<Link className="text-link" to="/features">Explore Might <b>→</b></Link></div><p className="release-note">Now available: <strong>Might v{currentRelease.version}</strong> · Windows, Intel Mac & Android</p></div><Orbit /></section>
  <section className="statement"><p className="eyebrow">DESIGNED FOR WHAT’S NEXT</p><h2>A browser that gets out of your way.</h2><p>Might keeps the things you love about the web close, and the noise at a distance.</p><div className="stat-grid"><div><b>Private by design</b><span>Your browsing is yours.</span></div><div><b>Built for momentum</b><span>Quick, considered, capable.</span></div><div><b>Curiously yours</b><span>Adaptable to how you think.</span></div></div></section>
  <FeatureStrip /></> }

function FeatureStrip(){return <section className="feature-strip"><div><p className="eyebrow">ONE PLACE. MORE POSSIBLE.</p><h2>Every tab has a little more Might.</h2><Link className="text-link" to="/features">Meet the features <b>→</b></Link></div><div className="mini-grid"><article><span>⌕</span><b>Might Search</b><p>Answers at your pace.</p></article><article><span>✦</span><b>Nyxa AI</b><p>A helpful thought partner.</p></article><article><span>◈</span><b>Labs</b><p>Where experiments live.</p></article><article><span>◉</span><b>Offline Games</b><p>Good company, unplugged.</p></article></div></section>}

function Download(){const android = currentRelease.downloads.find(d=>d.platform==='Android');return <PageIntro eyebrow="GET MIGHT" title="A better web is one download away." copy="Choose the version made for your device. It's free to download and use."><section className="download-grid">{currentRelease.downloads.filter(d=>d.platform!=='Android').map((d,i)=><article className="download-card" key={d.platform}><div className="platform-icon">{d.icon}</div><p className="eyebrow">MIGHT v{currentRelease.version}</p><h2>{d.platform}</h2><p>{d.detail}</p><DownloadButton download={d} primary={i===0}/><small className="filename">{d.file}</small></article>)}</section><section className="android-callout"><div><p className="eyebrow">ANDROID</p><h2>Might for Android</h2><p>Might Search, tabs, SafeSearch, bookmarks and downloads — now in your pocket. Install the APK on Android 7.0 or later.</p>{android && <div className="android-download"><DownloadButton download={android} primary /><small className="filename">{android.file}</small></div>}</div><span className="soon">AVAILABLE NOW</span></section></PageIntro>}

const features=[['⌕','Might Search','Search that feels like a starting point, not a detour. Find answers and move forward without the clutter.'],['✦','Nyxa AI','A thoughtful AI companion inside your browser—ready to help you explore, understand, and create.'],['◌','Private by design','Your attention is precious. Might is built around a more respectful, less intrusive web experience.'],['▣','Pinned websites','Keep the places you return to within reach. Pin your essentials and make a home for your web.'],['◉','Offline games','A little delight when the signal drops. Familiar favorites, ready whenever you are.'],['⌬','Might Labs','Try what’s coming next. Labs is a home for experimental features and ideas still taking shape.']]
function Features(){return <PageIntro eyebrow="THE MIGHT EXPERIENCE" title="Made to make the web feel better." copy="Might pairs a quiet visual language with tools that give you more room to think."><section className="features-grid">{features.map(([icon,title,text],i)=><article className="feature-card" key={title}><span className="feature-icon">{icon}</span><span className="feature-number">0{i+1}</span><h2>{title}</h2><p>{text}</p></article>)}</section></PageIntro>}

function Changelog(){return <PageIntro eyebrow="RELEASE NOTES" title="Always moving forward." copy="Every release makes Might a little faster, smoother, and more capable."><div className="timeline">{releases.map(r=><article className="release" key={r.version}><div className="release-meta"><span className="pill">{r.current?'LATEST':'RELEASE'}</span><p>{r.date}</p></div><div><h2>Might {r.version}</h2><ul>{r.highlights.map(x=><li key={x}>{x}</li>)}</ul><Link className="text-link" to="/download">Download this release <b>→</b></Link></div></article>)}</div></PageIntro>}

function About(){return <PageIntro eyebrow="ABOUT MIGHT" title="A more human way to browse." copy="Might is an independent browser project built around a simple idea: the web should feel useful, personal, and a little more joyful."><section className="about-grid"><article><span>01</span><h2>Less noise</h2><p>We believe software should respect your focus. Might’s design makes space for what matters.</p></article><article><span>02</span><h2>More curiosity</h2><p>The web is still full of possibility. We’re building tools that make exploring it feel exciting again.</p></article><article><span>03</span><h2>Built in public spirit</h2><p>Might will keep evolving, one considered release at a time. Thanks for being early.</p></article></section><section className="closing"><Logo/><h2>There’s more web ahead.</h2><Link className="button primary" to="/download">Download Might <b>→</b></Link></section></PageIntro>}

function PageIntro({eyebrow,title,copy,children}){return <><section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></section>{children}</>}
function App(){const { pathname: path } = useLocation(); let Page=path==='/download'?Download:path==='/features'?Features:path==='/changelog'?Changelog:path==='/about'?About:Home; return <><Header/><main><Page/></main><footer><div className="brand"><Logo/><span>Might</span></div><p>Browse with intent.</p><span>© {new Date().getFullYear()} Might. All rights reserved.</span></footer></>}
createRoot(document.getElementById('root')).render(<HashRouter><App/></HashRouter>)
