import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Applications } from './pages/Applications'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
import { Family } from './pages/Family'
import { Guide } from './pages/Guide'
import { Guides } from './pages/Guides'
import { Home } from './pages/Home'
import { Landing } from './pages/Landing'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { ProductDetail } from './pages/ProductDetail'
import { Products } from './pages/Products'
import { Terms } from './pages/Terms'
import { ThankYou } from './pages/ThankYou'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/collaborative-welding-robot" element={<Family family="cobot" />} />
        <Route path="products/handheld-laser-welding-machine" element={<Family family="laser" />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="applications" element={<Applications />} />
        <Route path="guides" element={<Guides />} />
        <Route path="guides/:slug" element={<Guide />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="lp/:slug" element={<Landing />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="thank-you" element={<ThankYou />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
