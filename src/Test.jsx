import { useState } from "react";
function Test(){
const [ActiveSection,SetActiveSection]=useState('')
const education=(
    <>
    <div>
        <h3>BS Computer Science</h3>
        <p>Bacha Khan University Charsadda</p>
    </div>
    </>
)
const Skills=(
    <>
    <div>
        <h3>BootStrap</h3>
        <h3>Html</h3>
        <h3>JavaScript</h3>
    </div>
    </>
)

    return(
        <>
        <section>
            <h3>4+ Years Of Education</h3>
            <h1>My Resume</h1>
            <div className>
                <span onClick={()=>SetActiveSection('education')} >Education</span>
                <span onClick={()=>SetActiveSection('Skills')} >Skills</span>
                <span>Portfolio</span>
                <span>Certificate</span>
            </div>
        </section>
        {ActiveSection==='education' && education}
        {ActiveSection==='Skills' && Skills}
        </>
    )
}
export default Test