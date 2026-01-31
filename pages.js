// define json processing function
function seeTree(data) {
  const titles = {}
  const walk = items => items.forEach(item => {
    if (item.type === 'file') titles[item.content_path] = item.title
    if (item.children) walk(item.children)
  })
  walk(data.root)
  return titles
}

export default container => {
  const home = () => { container.textContent = 'This is Home page' }

  const list = async () => { 
    container.textContent = 'Loading...'
    try {
      const res = await fetch('manifest.json')
      const data = await res.json()
      const titles = seeTree(data)
      
      const raw_hom = await fetch('content-store/readme.html')
      const hom = await raw_hom.text()
      container.innerHTML = hom

    } catch (err) {
      container.textContent = 'Error loading manifest: ' + err.message
    }
  }

  const detail = (params) => {
    const { id } = params
    container.textContent = `This is Detail Page with Id ${id}` 
  }

  const anotherDetail = (params) => {
    const { id, anotherId } = params
    container.textContent = `This is Detail Page with Id ${id} and AnotherId ${anotherId}`
  }

  const notFound = () => { container.textContent = 'Page Not Found!' }

  return {
    home,
    list,
    detail,
    anotherDetail,
    notFound
  }
}

