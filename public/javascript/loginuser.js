
let icon=document.querySelector("#icon");
let header=document.querySelector("#header");
let image=document.querySelector(".logo-img img");
let c=0;
let div;

icon.addEventListener("click",()=>
{
    if(c==0)
    {
        div=document.createElement("div");
        div.className="new-div";
        header.append(div);
        icon.style.color="red";

        let ul=document.createElement("ul");
        div.append(ul);
        let li=document.createElement("li");

        let add=document.createElement("a");
        add.href="/loginuser_add";
        add.innerText="Add";
        li.appendChild(add);
        ul.appendChild(li);

        let apoinment=document.createElement("a");
        apoinment.href="/loginuser_apoinment";
        apoinment.innerText="Apoinment";
        li.appendChild(apoinment);
        ul.appendChild(li);

        let view_apoinment=document.createElement("a");
        view_apoinment.href="/loginuser_view_apoinment";
        view_apoinment.innerText="View_Apoinment";
        li.appendChild(view_apoinment);
        ul.appendChild(li);

        let create=document.createElement("a");
        create.href="/create";
        create.innerText="Create";
        li.appendChild(create);
        ul.appendChild(li);

        let view=document.createElement("a");
        let li2=document.createElement("li");
        view.href="/logout";
        view.innerText="Logout";
        li2.appendChild(view);
        ul.appendChild(li2);
        c=1;

    }
    else{
        if(div)
        {
            icon.style.color="black";
            div.remove();
            c=0;
        }
    }
    
})
