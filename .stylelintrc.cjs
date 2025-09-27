module.exports = {
  // 注册stylelint的prettier插件
  plugins: ['stylelint-prettier'],
  // 继承一系列规则集合
  extends: [
    // standard规则集合
    'stylelint-config-standard',
    // standard规则集合的scss版本
    'stylelint-config-standard-scss',
    // 样式属性顺序规则
    'stylelint-config-recess-order',
    // 嵌入Prettier规则
    'stylelint-config-prettier',
    'stylelint-prettier/recommended'
  ],
  // 配置rules
  rules: {
    // 开启Prettier自动格式化功能
    'prettier/prettier': true
  }
};