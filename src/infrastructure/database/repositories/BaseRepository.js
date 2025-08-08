class BaseRepository {
  constructor(model) {
    this.model = model
  }

  async create(data) {
    const entity = new this.model(data)
    return await entity.save()
  }

  async findById(id, options = {}) {
    let query = this.model.findById(id)

    if (options.populate) {
      query = query.populate(options.populate)
    }

    if (options.select) {
      query = query.select(options.select)
    }

    return await query.exec()
  }

  async findOne(filter, options = {}) {
    let query = this.model.findOne(filter)

    if (options.populate) {
      query = query.populate(options.populate)
    }

    if (options.select) {
      query = query.select(options.select)
    }

    return await query.exec()
  }

  async findWithPagination(filter = {}, options = {}) {
    const {
      page = 1,
      limit = 10,
      sort = { createdAt: -1 },
      populate,
      select,
    } = options

    const skip = (page - 1) * limit

    let query = this.model.find(filter).sort(sort).skip(skip).limit(limit)

    if (populate) query = query.populate(populate)
    if (select) query = query.select(select)

    const [data, total] = await Promise.all([
      query.exec(),
      this.model.countDocuments(filter),
    ])

    return {
      data,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    }
  }

  async update(id, data) {
    return await this.model.findByIdAndUpdate(
      id,
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true },
    )
  }

  async delete(id) {
    return await this.model.findByIdAndDelete(id)
  }

  async count(filter = {}) {
    return await this.model.countDocuments(filter)
  }
}

module.exports = BaseRepository
