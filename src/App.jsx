
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layouts from './components/Layouts/Layouts';
import AbouTUs from './pages/AbouTUs';
import Blogs from './pages/Blogs';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import ArticleDetails from './components/ArticleDetails/ArticleDetails';

export default function App() {
  
  let rouring = createBrowserRouter([
    { path: '' , element: <Layouts/> , children: [
      { index: true, element: <Home/>},
      
    { path: 'about' , element: <AbouTUs/>},
    { path: 'blogs' , element: <Blogs/>},
    { path: "/blogs/:slug", element: <ArticleDetails /> },
    { path: '*', element: <NotFound/>}
    ]}
    
  ])

  return (
    <>
          <RouterProvider router={rouring}></RouterProvider>

    </>
  )
}
