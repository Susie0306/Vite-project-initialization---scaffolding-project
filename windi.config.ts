import { defineConfig } from "vite-plugin-windicss";

export default defineConfig({
  //开启attributify
  attributify: true,
  shortcuts: {
    "flex-c": "felx justify-center items-center",
  }
  //<div className="flex-c"><div>
  //等同于下面这段
  //<div className="flex justify-center items-center"></div>

});