<template>
	<view class="content">
		<view class="title">{{title}}</view>
		<view class="art-content">
			<rich-text class="richText" :nodes="strings"></rich-text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: '',
				strings: ''
			}
		},
		onLoad:function(e){
			console.log(e);
			uni.request({
				url: 'https://unidemo.dcloud.net.cn/api/news/36kr/'+e.newsid,
				method:'GET',
				data:{},
				success: res => {
					console.log(res);
					this.title = res.data.title;
					this.strings = res.data.content;
				},
				fail: () => {},
				complete: () => {}
			});
		},
		methods: {
			
		}
	}
</script>

<style>
	.content{
		padding: 10upx 2%;
		width: 96%;
		flex-wrap: wrap;
	}
	.title{
		line-height: 2em;
		font-weight: 700;
		font-size: 38upx;
	}
	.art-content{
		line-height: 2em;
	}
</style>

<!-- <template>
	<view class="content">
		<view class="title">{{diary.title || '无标题'}}</view>
		<view class="time">{{ formatDate(diary.createdAt) }}</view>
		<view class="art-content">
			<text>{{ diary.content }}</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				diary: {}
			};
		},
		onLoad(e){
			// console.log(e);
			const id = e.id;
				const all = uni.getStorageSync('myDiaries') || '[]';
				const diaries = JSON.parse(all);
				const found = diaries.find(d => d.id == id);
				if (found) {
					this.diary = found;
				} else {
					uni.showToast({ title: '日记不存在', icon: 'none' });
					setTimeout(() => uni.navigateBack(), 1000);
				}
		},
		methods: {
			formatDate(timestamp) {
				const date = new Date(timestamp);
				return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
			}
		}
	}
</script>

<style>
	.content {
		padding: 30rpx;
	}
	.title {
		font-size: 40rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
	}
	.time {
		color: #888;
		font-size: 26rpx;
		margin-bottom: 30rpx;
	}
	.art-content {
		line-height: 1.8;
		font-size: 32rpx;
		white-space: pre-wrap; /* 保留换行 */
	}
</style>

<!-- <template>
	<view class="content">
		<view class="title">{{ diary.title || '无标题' }}</view>
		<view class="time">{{ formatDate(diary.createdAt) }}</view>


		<image v-if="diary.image" :src="diary.image" class="diary-image" mode="widthFix" @tap="previewImage" />

		<view class="art-content">
			<text>{{ diary.content }}</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			diary: {}
		};
	},
	onLoad(e) {
		const id = e.id;
		const all = uni.getStorageSync('myDiaries') || '[]';
		const diaries = JSON.parse(all);
		const found = diaries.find(d => d.id == id);
		if (found) {
			this.diary = found;
		} else {
			uni.showToast({ title: '日记不存在', icon: 'none' });
			setTimeout(() => uni.navigateBack(), 1000);
		}
	},
	methods: {
		formatDate(timestamp) {
			const date = new Date(timestamp);
			return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
		},
		previewImage() {
			uni.previewImage({
				urls: [this.diary.image]
			});
		}
	}
};
</script>

<style>
.content {
	padding: 30rpx;
}
.title {
	font-size: 40rpx;
	font-weight: bold;
	margin-bottom: 20rpx;
}
.time {
	color: #888;
	font-size: 26rpx;
	margin-bottom: 30rpx;
}
.diary-image {
	width: 100%;
	border-radius: 12rpx;
	margin: 20rpx 0;
}
.art-content {
	line-height: 1.8;
	font-size: 32rpx;
	white-space: pre-wrap;
}
</style> -->

