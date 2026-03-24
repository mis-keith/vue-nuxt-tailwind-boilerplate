export default function useProduct() {
  const apiEndPoint = `${useApiUrl()}/product`

  // GET ALL
  async function getAllProducts(filters?: { page?: number; limit?: number; search?: string }) {
    try {
      const response = await $fetch<any>(apiEndPoint, {
        method: 'GET',
        query: filters
      })
      return {
        items: response.items || [],
        pages: response.pages || 1,
        total: response.total || 0,
        pageRange: response.pageRange || ''
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      return { items: [], pages: 1, total: 0, pageRange: '' }
    }
  }

  // GET BY ID
  async function getProductById(id: string) {
    try {
      const response = await $fetch<any>(`${apiEndPoint}/${id}`, {
        method: 'GET'
      })
      return response
    } catch (error) {
      console.error('Error fetching product by ID:', error)
      throw error
    }
  }

  // CREATE
  async function createProduct(payload: {
    name: string
    barcode: string
    price: number
    stock?: number
  }) {
    try {
      const response = await $fetch(apiEndPoint, {
        method: 'POST',
        body: payload
      })
      return response
    } catch (error) {
      console.error('Error creating product:', error)
      throw error
    }
  }

  // UPDATE
  async function updateProduct(id: string, payload: {
    name?: string
    barcode?: string
    price?: number
    stock?: number
  }) {
    try {
      const response = await $fetch(`${apiEndPoint}/${id}`, {
        method: 'PUT',
        body: payload
      })
      return response
    } catch (error) {
      console.error('Error updating product:', error)
      throw error
    }
  }

  // SCAN BARCODE
  async function scanProduct(barcode: string) {
    try {
      const response = await $fetch(`${apiEndPoint}/scan`, {
        method: 'POST',
        body: { barcode }
      })
      return response
    } catch (error) {
      console.error('Error scanning product:', error)
      throw error
    }
  }

  // STOCK IN
  async function stockIn(barcode: string, qty: number) {
    try {
      const response = await $fetch(`${apiEndPoint}/stock-in`, {
        method: 'POST',
        body: { barcode, qty }
      })
      return response
    } catch (error) {
      console.error('Error stocking in product:', error)
      throw error
    }
  }

  // DELETE
  async function deleteProduct(id: string) {
    try {
      const response = await $fetch(`${apiEndPoint}/${id}`, {
        method: 'DELETE'
      })
      return response
    } catch (error) {
      console.error('Error deleting product:', error)
      throw error
    }
  }

  return {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    scanProduct,
    stockIn,
    deleteProduct
  }
}