<template>
        <view class="header-box flex justify-between align-center" :style="{ 'background': headerBg, 'height': headerHeight}">
            <view class="leftIcon" v-if="showleftIcon">
                <u-icon size="23" :color="leftIconColor" name="arrow-left" @click="handleBack"></u-icon>
            </view>
            <view class="content">
                <slot></slot>
            </view>
        </view>
</template>

<script>
export default {
    data() {
        return {
        }
    },
    computed: {
    },
    props: {
        showleftIcon: {
            type: [Boolean],
            default: true
        },
        leftIconColor: {
            type: [String],
            default: '#fff'
        },
        headerBg: {
            type: [String],
            default: 'transparent'
        },
        headerHeight: {
            type: [String],
            default: '68rpx'
        },
    },
    onLoad(options) {
        console.log(options, '---');

    },
    methods: {
        handleBack() {
            this.$emit('back')
        },
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
    .header-box {
        width: 100%;
        z-index: 999; // 确保在其他内容之上
        box-sizing: border-box;
        .leftIcon{
            width: 30px;
            
        }
        .content{
            flex: 1;
        }
    }
</style>