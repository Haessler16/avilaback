const BaseRepository = require('./BaseRepository')
const UserModel = require('../models/UserModel')

class UserRepository extends BaseRepository {
  constructor() {
    super(UserModel)
  }

  async findByEmail(email, options = {}) {
    let query = this.model.findOne({ email: email.toLowerCase() })

    if (options.includePassword) {
      query = query.select('+password')
    }

    return await query.exec()
  }

  async addRefreshToken(userId, token) {
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 días

    return await this.model.findByIdAndUpdate(userId, {
      $push: {
        refreshTokens: {
          token,
          expiresAt,
        },
      },
    })
  }

  async removeRefreshToken(userId, token) {
    return await this.model.findByIdAndUpdate(userId, {
      $pull: {
        refreshTokens: { token },
      },
    })
  }

  async updateLastLogin(userId) {
    return await this.model.findByIdAndUpdate(userId, { lastLogin: new Date() })
  }
}

module.exports = { UserRepository }
