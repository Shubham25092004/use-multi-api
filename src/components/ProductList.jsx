import React from 'react'
import useCustomAPI from '../hook/useCustomAPI'

const ProductList = () => {

  const { products, loading, error } = useCustomAPI('https://fakestoreapi.com/products')

  if (loading) return <div className="spinner-border" role="status"></div>
  if (error) return <p>Error while getting products... {error.message}</p>

  return (
    <div className="container mt-4">
      <h3 className='mb-3'>Product List</h3>

      <div className='row'>
        {products.map((prod, i) => (
          <div className='col-12 col-md-6 col-lg-3' key={i}>
            <div className="card mb-3" style={{ maxWidth: "540px" }}>
              <div className="row g-0">

                <div className="col-md-4">
                  <img src={prod.image} className="img-fluid rounded-start" alt={prod.title} />
                </div>

                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{prod.title}</h5>
                    <p className="card-text">{prod.description.slice(0, 50)}...</p>
                    <p className="card-text"><small className="text-muted">Price: ${prod.price}</small></p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default ProductList
