import './globals.css'
import Sidebar from '../components/Sidebar'
import AIAssistant from '../components/AIAssistant'
export const metadata={title:'Creator Manager'}
export default function RootLayout({children}){
  return <html lang="en"><body><div className="layout"><Sidebar/>{children}<AIAssistant/></div></body></html>
}
