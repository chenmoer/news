<template>
	<view class="content">
		<view class="uni-list">
			<view class="uni-list-cell" hover-class="uni-list-cell-hover" v-for="(item,index) in news" :key="index" @tap="openinfo" :data-newsid="item.post_id">
				<view class="uni-media-list">
					<image class="uni-media-list-logo" :src="item.author_avatar" mode="aspectFill"@error="onImgError(index)"></image>
					<view class="uni-media-list-body">
						<view class="uni-media-list-text-top">{{ item.title }}</view>
						<view class="uni-media-list-text-bottom uni-ellipsis">{{ item.created_at }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			news: [],
			defaultAvatar: '/static/tihuan.png'
		};
	},
	onLoad() {
		uni.showLoading({
			title:"加载中..."
		})
		uni.request({
			url: 'https://unidemo.dcloud.net.cn/api/news',
			method: 'GET',
			data: {},
			success: res => {
				this.news = res.data;
				uni.hideLoading();
			},
			fail: () => {},
			complete: () => {}
		});
	},
	methods: {
		onImgError(index) {
			this.news[index].author_avatar = this.defaultAvatar;
		},
		openinfo(e) {
			var newsid = e.currentTarget.dataset.newsid;
			uni.navigateTo({
				url: '../info/info?newsid='+newsid
			});
		}
	}
};
</script>

<style>
	.uni-media-list-body{
		height: auto;
	}
	.uni-media-list-text-top{
		line-height: 1.6em;
	}
</style>

<!-- <template>
	<view class="content">
		<view class="uni-list">
			<view class="uni-list-cell" hover-class="uni-list-cell-hover" v-for="(item,index) in diaries" :key="item.id"
				@tap="openinfo" :data-diaryid="item.id">
				<view class="uni-media-list">
					<image class="uni-media-list-logo" :src="'/static/note.png'" mode="aspectFill"></image>
					<view class="uni-media-list-body">
						<view class="uni-media-list-text-top">{{ item.title || '无标题'}}</view>
						<view class="uni-media-list-text-bottom uni-ellipsis">{{ formatDate(item.createdAt) }}</view>
					</view>
					<button @click.stop="deleteDiary(item.id, index)">删除</button> 
				</view>
			</view>
		</view>
		<view class="add-btn" @tap="goToAdd"> + </view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				diaries: []
			};
		},
		onLoad() {
			this.loadDiaries();
		},
		onShow() {
			this.loadDiaries();
		},
		methods: {
			loadDiaries() {
				const data = uni.getStorageSync('myDiaries');
				this.diaries = data ? JSON.parse(data) : [];
			},
			formatDate(timestamp) {
				const date = new Date(timestamp);
				return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
			},
			openinfo(e) {
				const id = e.currentTarget.dataset.diaryid;
				uni.navigateTo({
					url: '../info/info?id=' + id
				});
			},
			goToAdd() {
				uni.navigateTo({
					url: '../add/add'
				});
			},
			deleteDiary(id, index) { // 删除日记的方法
			// 弹出确认框
				uni.showModal({
					title: '提示',
					content: '确定要删除这条日记吗？',
					success: (res) => {
						if (res.confirm) {
						// 从本地存储中移除该条目
							let diaries = uni.getStorageSync('myDiaries') || '[]';
							diaries = JSON.parse(diaries);
							diaries = diaries.filter(diary => diary.id !== id);
							// 更新本地存储
								uni.setStorageSync('myDiaries', JSON.stringify(diaries));
								// 更新当前页面的数据
								this.diaries.splice(index, 1);
						}
					}
				});
			}
		}
	};
</script>

<style>
	.content {
		padding: 20rpx;
	}

	.uni-media-list-logo {
		width: 80rpx;
		height: 80rpx;
		border-radius: 10rpx;
	}

	.add-btn {
		position: fixed;
		right: 40rpx;
		bottom: 40rpx;
		width: 80rpx;
		height: 80rpx;
		background-color: #007AFF;
		color: white;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 48rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
	}
	.uni-media-list-body {
		display: flex;
		flex-direction: column;
		flex-grow: 1;
	}
	
	.uni-media-list-body button {
		align-self: flex-end;
		margin-top: auto;
		background-color: #ff4d4f; /* 红色背景 */
		color: white;
		font-size: 32rpx;
		padding: 10rpx 20rpx;
		border-radius: 8rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
	}
</style> -->