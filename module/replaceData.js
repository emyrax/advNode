
   //formatIntlNumber
const formatIntlNumber = (number, locale, currency) => {
    const option = {
        style: "currency",
        currency: currency,

    }
    return new Intl.NumberFormat(locale, option)
        .format(number)
  }
module.exports = function replaceData(productListHtml,productData){
  
         let output = productListHtml.replace("{{%phoneBrand%}}", productData?.brand) 
      output= output.replace("{{%phoneScreenSize%}}",productData?.details.screen_size)
       output= output.replace("{{%phoneProcessor%}}",productData?.details.processor)
        output= output.replace("{{%phoneStorage%}}",productData?.details.storage)
         output= output.replace("{{%phoneCamera%}}",productData?.details.camera)
       output= output.replace("{{%phonePrice%}}",formatIntlNumber((productData?.price*150),"en-Ng","NGN"))
       output= output.replace("{{%phoneModel%}}",productData?.model)
       output= output.replace("{{%phoneID%}}",productData?.id)

         return output
     }