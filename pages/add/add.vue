<!-- <template>
	<view class="container">
		<input class="title-input" v-model="title" placeholder="请输入日记标题（可选）" />
		<textarea class="content-input" v-model="content" placeholder="写下今天的日记吧..." />
		<button class="save-btn" @click="save">保存日记</button>
	</view>
</template>

<script>
export default {
	data() {
		return {
			title: '',
			content: ''
		};
	},
	methods: {
		save() {
			if (!this.content.trim()) {
				uni.showToast({ title: '内容不能为空', icon: 'none' });
				return;
			}

			const all = uni.getStorageSync('myDiaries') || '[]';
			const diaries = JSON.parse(all);

			const newDiary = {
				id: Date.now(), // 用时间戳当唯一 ID
				title: this.title,
				content: this.content,
				createdAt: Date.now()
			};

			diaries.unshift(newDiary); // 插入到最前面

			uni.setStorageSync('myDiaries', JSON.stringify(diaries));

			uni.showToast({ title: '保存成功！', icon: 'success' });
			setTimeout(() => {
				uni.navigateBack();
			}, 800);
		}
	}
};
</script>

<style>
.container {
	padding: 30rpx;
}
.title-input {
	border: 1px solid #ddd;
	padding: 20rpx;
	border-radius: 10rpx;
	margin-bottom: 20rpx;
	font-size: 32rpx;
}
.content-input {
	width: 100%;
	height: 500rpx;
	border: 1px solid #ddd;
	padding: 20rpx;
	border-radius: 10rpx;
	font-size: 32rpx;
	line-height: 1.6;
}
.save-btn {
	margin-top: 40rpx;
	background-color: #007AFF;
	color: white;
}
</style> -->
<!-- 
<template>
	<view class="container">
		<input class="title-input" v-model="title" placeholder="请输入日记标题（可选）" />


		<view v-if="imagePath" class="image-preview">
			<image :src="imagePath" mode="aspectFit" @tap="previewImage"></image>
			<text class="delete-img" @tap="clearImage">✕</text>
		</view>


		<button class="choose-btn" @click="chooseImage" v-if="!imagePath">+ 添加照片</button>

		<textarea class="content-input" v-model="content" placeholder="写下今天的日记吧..." />

		<button class="save-btn" @click="save">保存日记</button>
	</view>
</template>

<script>
export default {
	data() {
		return {
			title: '',
			content: '',
			imagePath: '' // 本地临时路径
		};
	},
	methods: {
		// 选择图片（从相册或拍照）
		chooseImage() {
			uni.chooseImage({
				count: 1, // 只选一张
				sizeType: ['compressed'], // 压缩图
				sourceType: ['album', 'camera'], // 相册或相机
				success: (res) => {
					this.imagePath = res.tempFilePaths[0]; // 临时路径
				},
				fail: (err) => {
					console.error('选择图片失败', err);
					uni.showToast({ title: '选择图片失败', icon: 'none' });
				}
			});
		},

		// 预览大图
		previewImage() {
			uni.previewImage({
				urls: [this.imagePath]
			});
		},

		// 清除图片
		clearImage() {
			this.imagePath = '';
		},

		// 保存日记
		save() {
			if (!this.content.trim() && !this.imagePath) {
				uni.showToast({ title: '请至少输入文字或选择图片', icon: 'none' });
				return;
			}

			// 获取所有日记
			const all = uni.getStorageSync('myDiaries') || '[]';
			const diaries = JSON.parse(all);

			// 如果有图片，保存到本地缓存（持久化）
			let savedImagePath = '';
			if (this.imagePath) {
				// 使用时间戳生成唯一文件名
				const timestamp = Date.now();
				const fileName = `diary_${timestamp}.jpg`;

				// 将临时文件保存到本地文档目录（持久化）
				uni.saveFile({
					tempFilePath: this.imagePath,
					filePath: `${uni.env.USER_DATA_PATH}/${fileName}`,
					success: (res) => {
						savedImagePath = res.savedFilePath;
						this._doSave(savedImagePath);
					},
					fail: () => {
						uni.showToast({ title: '图片保存失败', icon: 'none' });
					}
				});
			} else {
				this._doSave('');
			}
		},

		// 实际保存逻辑
		_doSave(imagePath) {
			const newDiary = {
				id: Date.now(),
				title: this.title,
				content: this.content,
				image: imagePath, // 存储持久化路径
				createdAt: Date.now()
			};

			const all = uni.getStorageSync('myDiaries') || '[]';
			const diaries = JSON.parse(all);
			diaries.unshift(newDiary);

			uni.setStorageSync('myDiaries', JSON.stringify(diaries));

			uni.showToast({ title: '保存成功！', icon: 'success' });
			setTimeout(() => {
				uni.navigateBack();
			}, 800);
		}
	}
};
</script>

<style>
.container {
	padding: 30rpx;
}
.title-input {
	border: 1px solid #ddd;
	padding: 20rpx;
	border-radius: 10rpx;
	margin-bottom: 20rpx;
	font-size: 32rpx;
}
.image-preview {
	position: relative;
	width: 200rpx;
	height: 200rpx;
	margin: 20rpx 0;
	border-radius: 12rpx;
	overflow: hidden;
}
.image-preview image {
	width: 100%;
	height: 100%;
}
.delete-img {
	position: absolute;
	top: -10rpx;
	right: -10rpx;
	background-color: red;
	color: white;
	width: 40rpx;
	height: 40rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28rpx;
}
.choose-btn {
	background-color: #f5f5f5;
	color: #333;
	margin: 20rpx 0;
}
.content-input {
	width: 100%;
	height: 400rpx;
	border: 1px solid #ddd;
	padding: 20rpx;
	border-radius: 10rpx;
	font-size: 32rpx;
	line-height: 1.6;
	margin-top: 20rpx;
}
.save-btn {
	margin-top: 40rpx;
	background-color: #007AFF;
	color: white;
}
</style> -->