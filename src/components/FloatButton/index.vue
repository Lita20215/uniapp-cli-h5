<template>
    <!-- 悬浮按钮 -->
    <view class="float-button" :class="[buttonClass, { 'scrolled': isScrolled }]" @click="goToPoint">
        <image src="/static/images/floatIcon.png"></image>
    </view>
</template>
<script>
export default {
    name: 'FloatButton',
    props: {
        isScrolled: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            isEnlarged: false,  // 是否放大
            isShaking: false,   // 是否摇晃
            isAnimating: true,  // 是否允许动画
            mainInterval: null, // 主定时器引用
            shakeTimeout: null, // 摇摆定时器引用
            shrinkTimeout: null // 缩小定时器引用
        }
    },
    watch: {
        isScrolled: {
            handler(newVal) {
                if (newVal) {
                    // 页面开始滚动，暂停动画
                    this.isAnimating = false;
                    this.isEnlarged = false;
                    this.isShaking = false;

                    // 清理现有定时器
                    if (this.shakeTimeout) {
                        clearTimeout(this.shakeTimeout);
                    }
                    if (this.shrinkTimeout) {
                        clearTimeout(this.shrinkTimeout);
                    }
                } else {
                    // 页面停止滚动，恢复动画
                    this.isAnimating = true;
                }
            },
            immediate: true
        }
    },
    computed: {
        buttonClass() {
            if (this.isEnlarged) {
                return this.isShaking ? 'enlarged shaking' : 'enlarged';
            }
            return ''; // 默认状态（缩小）
        },
    },

    mounted() {
        this.mainInterval = setInterval(() => {
            // 只有在允许动画时才执行
            if (this.isAnimating) {
                this.isEnlarged = true; // 开始放大
                this.isShaking = true;  // 开始摇摆

                this.shakeTimeout = setTimeout(() => {
                    this.isShaking = false; // 停止摇摆
                    this.shrinkTimeout = setTimeout(() => {
                        this.isEnlarged = false; // 缩小（在摇摆结束后再缩小）
                    }, 300); // 给一点延迟再缩小，让过渡更自然
                }, 1500); // 摇摆持续时间
            }
        }, 2800); // 每2.8秒一次
    },
    beforeDestroy() {
        // 清理所有定时器
        if (this.mainInterval) {
            clearInterval(this.mainInterval);
        }
        if (this.shakeTimeout) {
            clearTimeout(this.shakeTimeout);
        }
        if (this.shrinkTimeout) {
            clearTimeout(this.shrinkTimeout);
        }
    },
    methods: {
        goToPoint() {
            this.$tab.switchTab(`/pages/point/index`)
        },
    }
}
</script>
<style lang="scss" scoped>
.float-button {
    position: fixed;
    bottom: 200px;
    right: 0;
    width: 142rpx;
    height: 138rpx;
    z-index: 999;
    transition: transform 0.3s ease, opacity 0.3s ease; // 添加过渡效果
    // 默认状态
    transform: translateX(0) scale(1);
    opacity: 1; // 默认不透明

    image {
        width: 100%;
        height: 100%;
    }
    // 滚动状态 - 向右移动并降低透明度
    &.scrolled {
        transform: translateX(50px) scale(1);
        opacity: 0.5;
    }

    // 放大状态
    &.enlarged {
        transform: translateX(0) scale(1.1);
        opacity: 1;
    }
}

// 摇摆动画
.float-button.shaking {
    animation: shake 1.5s ease-in-out;
}

@keyframes shake {
    0% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    8.33% {
        transform: translateX(0) scale(1.1) rotate(-10deg);
        opacity: 1;
    }

    16.66% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    25% {
        transform: translateX(0) scale(1.1) rotate(10deg);
        opacity: 1;
    }

    33.33% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    41.66% {
        transform: translateX(0) scale(1.1) rotate(-10deg);
        opacity: 1;
    }

    50% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    58.33% {
        transform: translateX(0) scale(1.1) rotate(10deg);
        opacity: 1;
    }

    66.66% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    75% {
        transform: translateX(0) scale(1.1) rotate(-10deg);
        opacity: 1;
    }

    83.33% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }

    91.66% {
        transform: translateX(0) scale(1.1) rotate(10deg);
        opacity: 1;
    }

    100% {
        transform: translateX(0) scale(1.1) rotate(0deg);
        opacity: 1;
    }
}
</style>