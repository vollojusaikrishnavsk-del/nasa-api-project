const home=()=>{
    return (
        `<div class="home-container">
            <div class="search-box">
                <form id="searchForm">
                    <input type="text" class="search-param" placeholder="Enter the name of the Object that you want to see">
                    <button type="submit">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>
                </form>
            </div>
            <div class="images-container"> 
            </div>
        </div>`
    )
}
export const bindHome=()=>{
    const inp = document.querySelector(".search-param")
    const form = document.querySelector("form")
    const div = document.querySelector(".images-container")
    form.addEventListener('submit',(e)=>{
        e.preventDefault();
        // console.log(inp.value);
        (async()=>{
            try{
                let res = await fetch(`https://images-api.nasa.gov/search?q=${inp.value}`)
                let data = await res.json()
                // console.log(data);
                // console.log(data.collection.items);
                let modifiedArr= data.collection.items.map((ele)=>{
                    let obj = {}
                    if(ele.links){
                    obj.description=ele?.data[0]?.description
                    obj.image=ele?.links[0]?.href.replaceAll(" ","%20")
                }
                    return obj
                })

                console.log(modifiedArr);
                let elemes = modifiedArr.map((ele)=>{
                    return (
                        `<div>
                            <img src=${ele.image} height="300px" width="300px">
                            <h3>${ele.description}</h3>
                        </div>`
                    )
                }).join("")
                // console.log(elemes);
                div.innerHTML=`${elemes}`
            }
            catch(error){
                console.log(error);
            }
        })()
        
    })
}
export default home;