function List(Props){
   const items=Props.items
   const category=Props.category

const listitems= items.map(ele=> <li key={ele.id}> {ele.name} {ele.age}</li>)
    return(<>
    <h3>{category} </h3>
    <ol>{listitems}</ol>
    </>)

}
List.defaultProps={
    items:[],
    category:'Array',
}
export default List
