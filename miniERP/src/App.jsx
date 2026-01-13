import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import GetProduct from './Components/Products/GetProduct'
import ProductList from './Components/Products/ProductList'
import OrderModal from './Components/Order/Ordermodel'
import ViewOrders from './Components/Order/ViewOrder'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
      
          <Route path='/inventory' Component={GetProduct}/>
           <Route path='/' Component={ProductList}/>
             <Route path='/OrderModel' Component={OrderModal}/>
               <Route path='/orders' Component={ViewOrders}/>
        
        
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App