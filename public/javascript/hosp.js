
let icon=document.querySelector("#icon");
let header=document.querySelector("#header");
let image=document.querySelector(".logo-img img");
let count=0;
let c=0;
let div;
let selec;
icon.addEventListener("click",()=>
{
    if(count===0 && c==0)
    {
        div=document.createElement("div");
        div.className="new-div";
        header.append(div);
        icon.style.color="red";

        let ul=document.createElement("ul");
        div.append(ul);
        let li=document.createElement("li");

        let add=document.createElement("a");
        add.href="/add-pasent";
        add.innerText="Add";
        li.appendChild(add);
        ul.appendChild(li);

        let view=document.createElement("a");
        let li2=document.createElement("li");
        view.href="/view-all-pasent";
        view.innerText="View";
        li2.appendChild(view);
        ul.appendChild(li2);

        let remove=document.createElement("a");
        let li3=document.createElement("li");
        remove.href="/remove-pasent";
        remove.innerText="Remove";
        li3.appendChild(remove);
        ul.appendChild(li3);

        let update=document.createElement("a");
        let li4=document.createElement("li");
        update.href="/update-pasent";
        update.innerText="Update";
        li4.appendChild(update);
        ul.appendChild(li4);

        let search=document.createElement("a");
        let li5=document.createElement("li");
        search.href="/search-pasent";
        search.innerText="Search";
        li5.appendChild(search);
        ul.appendChild(li5);

        let payment=document.createElement("a");
        let li6=document.createElement("li");
        payment.href="/payment-page";
        payment.innerText="Payment";
        li6.appendChild(payment);
        ul.appendChild(li6);
        
        let logout=document.createElement("a");
        let li9=document.createElement("li");
        logout.href="/logout";
        logout.innerText="Logout";
        li9.appendChild(logout);
        ul.appendChild(li9);

        count=1;

    }
    else{
        if(div)
        {
            icon.style.color="black";
            div.remove();
            count=0;
        }
    }
    
})


image.addEventListener("click",()=>
{
    if(c==0 && count==0)
    {
        selec=document.createElement("select");
        selec.className="select";
        header.append(selec);

        let empty_option=document.createElement("option");
        selec.append(empty_option);

        let doctor_option=document.createElement("option");
        doctor_option.value="/doctor";
        doctor_option.innerText="Doctor";
        selec.append(doctor_option);

        let view_doctor=document.createElement("option");
        view_doctor.value="/view_doctor";
        view_doctor.innerText="View Doctor";
        selec.append(view_doctor);

        let apoinment_option=document.createElement("option");
        apoinment_option.value="/apoinment";
        apoinment_option.innerText="Apoinment";
        selec.append(apoinment_option);

        let view_apoinment_option=document.createElement("option");
        view_apoinment_option.value="/view_apoinment";
        view_apoinment_option.innerText="View Apoinment";
        selec.append(view_apoinment_option);

        c=1;
        selec.addEventListener("change",function()
        {
            if(this.value){
                window.location.href=this.value;
            }
        });
    }
    else{
        if(selec){
            selec.remove();
            c=0;
        }
    }
});

let tl=gsap.timeline();

tl.from(".section a",{
    y:-60,
    delay:0.2,
    duration:0.7,
    stagger:0.1
})

gsap.from(".image2",{
    y:-50,
    delay:0.4,
    duration:1,
})