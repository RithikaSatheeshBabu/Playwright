const { expect } = require("@playwright/test");
const { trace } = require("node:console");

const config=({
  testDir:'./tests',
  timeout:40*1000,
  expect:{
    timeout:40*1000,
  },
  reporter:'html',
  use:{
    browserName:'chromium',
    headless:false,
    screenshot:'on',
    trace:'on'
  },
})
module.exports=config