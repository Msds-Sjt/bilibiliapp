// 多账号管理 - 所有账号信息存储
export const accountsKey = 'bilibili_accounts'
export const currentAccountKey = 'bilibili_current_account'

// 默认演示账号
const defaultAccount = {
	uid: '12345678',
	username: '星河八分甜甜_',
	phone: '13800000000',
	password: '123456',
	avatar: 'https://picsum.photos/80/80?random=200',
	level: 0,
	coin: 0,
	bCoin: 0.0,
	following: 106,
	follower: 0,
	dynamic: 0,
	totalViews: 256.3,
	totalLikes: 12.8,
	totalReads: 89.5,
	vip: true,
	vipExpired: true,
	vipExpire: '2027-06-30',
	registerTime: '2024-01-01'
}

// 获取所有账号
export function getAllAccounts() {
	try {
		const accounts = uni.getStorageSync(accountsKey)
		if (accounts && accounts.length > 0) return accounts
	} catch (e) {}
	// 没有存储过则初始化默认账号
	return [defaultAccount]
}

// 保存所有账号
export function saveAllAccounts(accounts) {
	uni.setStorageSync(accountsKey, accounts)
}

// 获取当前账号
export function getCurrentAccount() {
	try {
		const index = uni.getStorageSync(currentAccountKey)
		if (index !== undefined && index !== '') {
			const accounts = getAllAccounts()
			return accounts[parseInt(index)] || null
		}
	} catch (e) {}
	return null
}

// 设置当前账号索引
export function setCurrentAccount(index) {
	uni.setStorageSync(currentAccountKey, index)
}

// 登录验证
export function login(phone, password) {
	const accounts = getAllAccounts()
	for (let i = 0; i < accounts.length; i++) {
		if (accounts[i].phone === phone && accounts[i].password === password) {
			// 登录成功
			uni.setStorageSync('isLogin', true)
			uni.setStorageSync(currentAccountKey, i)
			return { success: true, account: accounts[i], index: i }
		}
	}
	return { success: false, message: '手机号或密码错误' }
}

// 注册新账号
export function register(username, phone, password) {
	const accounts = getAllAccounts()
	// 检查手机号是否已存在
	for (const acc of accounts) {
		if (acc.phone === phone) {
			return { success: false, message: '该手机号已注册' }
		}
	}
	const newAccount = {
		uid: Date.now().toString(),
		username,
		phone,
		password,
		avatar: `https://picsum.photos/80/80?random=${Date.now()}`,
		level: 1,
		coin: 0,
		bCoin: 0,
		following: 0,
		follower: 0,
		dynamic: 0,
		totalViews: 0,
		totalLikes: 0,
		totalReads: 0,
		vip: false,
		vipExpired: false,
		registerTime: new Date().toISOString().split('T')[0]
	}
	accounts.push(newAccount)
	saveAllAccounts(accounts)
	return { success: true, message: '注册成功' }
}

// 退出登录
export function logout() {
	uni.removeStorageSync('isLogin')
}

// ============ 个人资料存储 ============
const profileKeyPrefix = 'bilibili_profile_'

// 获取当前用户的个人资料
export function getProfile() {
	const account = getCurrentAccount()
	if (!account) return null
	const key = profileKeyPrefix + account.uid
	try {
		const data = uni.getStorageSync(key)
		if (data) return data
	} catch (e) {}
	return null
}

// 保存个人资料
export function saveProfile(profile) {
	const account = getCurrentAccount()
	if (!account) return
	const key = profileKeyPrefix + account.uid
	uni.setStorageSync(key, profile)
	// 同步更新账号的头像和昵称
	const accounts = getAllAccounts()
	const idx = uni.getStorageSync(currentAccountKey)
	if (idx !== undefined && accounts[idx]) {
		if (profile.avatar) accounts[idx].avatar = profile.avatar
		if (profile.nickname) accounts[idx].username = profile.nickname
		saveAllAccounts(accounts)
	}
}

// 更新账号的头像和昵称（登录时调用）
export function refreshCurrentAccount() {
	const account = getCurrentAccount()
	if (!account) return
	const profile = getProfile()
	if (profile) {
		const accounts = getAllAccounts()
		const idx = uni.getStorageSync(currentAccountKey)
		if (idx !== undefined && accounts[idx]) {
			if (profile.avatar) accounts[idx].avatar = profile.avatar
			if (profile.nickname) accounts[idx].username = profile.nickname
			saveAllAccounts(accounts)
		}
	}
}

export const myMenus = [
	{ icon: '', name: '历史记录', path: '' },
	{ icon: '⭐', name: '我的收藏', path: '' },
	{ icon: '', name: '稍后再看', path: '' },
	{ icon: '💰', name: '我的钱包', path: '' },
	{ icon: '👑', name: '我的大会员', path: '' },
	{ icon: '', name: '我的直播', path: '' },
	{ icon: '📤', name: '我的稿件', path: '' },
	{ icon: '📊', name: '创作中心', path: '' }
]

export const otherMenus = [
	{ icon: '📢', name: '消息通知', path: '' },
	{ icon: '⚙️', name: '设置', path: '' },
	{ icon: '🌙', name: '夜间模式', path: '' },
	{ icon: '❓', name: '帮助反馈', path: '' }
]
