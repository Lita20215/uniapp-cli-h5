export const callBackFloat = {
    data() {
        return {
            isPageScrolled: false, // 页面是否滚动
			scrollTimeout: null,
        };
      },
    methods: {
        floatFunc(e) {
            // 页面开始滚动
            if (e.scrollTop > 10 && !this.isPageScrolled) {
                this.isPageScrolled = true;
            }

            // 页面停止滚动检测
            if (this.scrollTimeout) {
                clearTimeout(this.scrollTimeout);
            }

            this.scrollTimeout = setTimeout(() => {
                if (this.isPageScrolled) {
                    this.isPageScrolled = false;
                }
            }, 1500); // 150ms 后认为停止滚动

        }
    }
}
