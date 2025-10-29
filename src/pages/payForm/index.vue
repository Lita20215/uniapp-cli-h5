<template>
    <view v-html="formEl"></view>
</template>
<script>
export default {
    data() {
        return {
            formEl: ''
        }
    },

    onLoad(options) {
        console.log(options, '---');
        this.formEl = options.form;
console.log(this.formEl,'this.formEl');


    },

    mounted() {
        // console.log(this.formEl, 'this.formEl');
        // setTimeout(() => {
        //     // 获取挂载点
        //     const formCon = document.getElementById('formCon');
        //     console.log(formCon, 'formCon');
        //     // 将表单内容渲染到挂载点
        //     formCon.innerHTML = this.formEl;
        //     console.log(formCon, 'formCon111');

        //     const form = formCon.querySelector('form');
        //     console.log(form, 'form');
        //     if (!form) {
        //         throw new Error('未找到有效的支付表单');
        //     }
        //     // 显示加载提示
        //     uni.showLoading({
        //         title: '正在跳转到支付...',
        //         mask: true
        //     });

        //     // 提交表单
        //     form.submit();

        // }, 1000);
    },
    methods: {

    }
}
</script>
<style></style>
