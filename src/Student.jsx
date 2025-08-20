function Student(prop) {
    const bye = <h1>Thanks for the visit come again</h1>

    if (prop.login && prop.age > 50) {
        return (
            <>
                <h1> You r eligible for the Senior citizen disconut Your Age: {prop.age} </h1>
                <h1>Hello and Welcome to our channel</h1>

            </>

        )

    }
    else{
        <h1>Dalta sta sa kar d</h1>
    }
}

export default Student