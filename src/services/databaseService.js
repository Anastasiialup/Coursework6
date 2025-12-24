class DatabaseService {
  static instance

  static getInstance() {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService()
    }
    return DatabaseService.instance
  }

  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data))
  }

  get(key) {
    return JSON.parse(localStorage.getItem(key)) || []
  }

  update(key, data) {
    this.save(key, data)
  }
}

export default DatabaseService.getInstance()
