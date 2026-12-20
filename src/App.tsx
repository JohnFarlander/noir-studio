import Nav from './components/Nav'
import Contact from './components/Contact'
import { Hero, Work, Studio, Services, Process, Journal } from './components/Sections'
export default function App() {
  return (<><a href="#work" className="skip">Skip to work</a><Nav /><main><Hero /><Work /><Studio /><Services /><Process /><Journal /></main><Contact /></>)
}
