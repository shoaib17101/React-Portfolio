import { useState } from "react";
function Onchange(){
const [name,setname]=useState()
function NameChange(e){
    setname(e.target.value)
}
const [quantity,setquantity]=useState(1)
function QuantityChange(e){
    setquantity(e.target.value)
}
const [payment,setpayment]=useState()
function PaymentChange(e){
    setpayment(e.target.value)
}
const [text,setText]=useState()
function TextChange(e){
    setText(e.target.value)
}
const [radio,setradio]=useState()
function RadioChange(e){
    setradio(e.target.value)
}

return(
    <>
    <h4>Enter Product Name {name} </h4>
    <input type="text" value={name} onChange={NameChange} />
    <h2>Set Quantity</h2>
    <input type="number" name="quantity" onChange={QuantityChange} value={quantity} />
    <h2>Quantity:{quantity} </h2>
    <h3>Select Payment Method</h3>
    <select name="" id="" onChange={PaymentChange}>
        <option value="">Select Option</option>
        <option value="MasterCard">MasterCard</option>
        <option value="Visa">Visa</option>
    </select>
    <p>{payment}</p>
    <textarea name="" id="" value={text} onChange={TextChange} placeholder="Select Shipping method" ></textarea>
    <p>{text} </p>
    <input type="radio" name="Pick up" id="" onChange={RadioChange} value={'Pick up'} checked={radio==='Pick up'}  />Pick Up
    <input type="radio" name="delivery" id="" onChange={RadioChange} value={'delivery'} checked={radio==='delivery'} />Delivery
    <p>Shipping: {radio}</p>
    </>
)
}
export default Onchange