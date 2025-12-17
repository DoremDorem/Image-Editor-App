let allFilters={
    brightness:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    blur:{
        min:0,
        max:200,
        value:100,
        unit:'px'
    },
    contrast:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    saturation:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    hueRotate:{
        min:0,
        max:360,
        value:0,
        unit:'deg'
    },
    grayscale:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    },
    sepia:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    },
    opacity:{
        min:0,  
        max:100,
        value:100,
        unit:'%'
    },
    invert:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    }
}


let filtersContainer=document.querySelector('.filters');
let imageCanvas=document.querySelector('.image-canvas');
let resetBtn=document.querySelector("#reset-btn");
let downloadBtn=document.querySelector("#download-btn");
let presetsContainer=document.querySelector('.presets');
let ctx=imageCanvas.getContext('2d');
let file=null
let image=null;

const makingFilterFields=(name,value,min,max,unit)=>{
    let div=document.createElement('div');
    div.classList.add('filter');
    let label=document.createElement('label');
    label.setAttribute('for',name);
    label.innerText=name.charAt(0).toUpperCase()+name.slice(1);
    let input=document.createElement('input');
    input.type='range';
    input.id=name;
    input.min=min;
    input.max=max;
    input.value=value;
    div.appendChild(label);
    div.appendChild(input);
    input.addEventListener('input',(e)=>{
    allFilters[name].value=input.value;
    applyFilters();
    });
    return div;
}


const createFilters=()=>{
    Object.keys(allFilters).forEach(keys=>{
    filtersContainer.appendChild(makingFilterFields(keys,allFilters[keys].value,allFilters[keys].min,allFilters[keys].max,allFilters[keys].unit));
})
}

createFilters();



let imageSelector=document.getElementById('image-container');
imageSelector.addEventListener('change',(e)=>{
    file=e.target.files[0];
    let img=new Image();
    img.src=URL.createObjectURL(file);
    document.querySelector('#text').style.display='none';
    document.querySelector('#image-icon').style.display='none';
    img.onload=()=>{
        image=img;
        imageCanvas.width=img.width;
        imageCanvas.height=img.height;
        ctx.drawImage(img,0,0);
    }
});


const applyFilters=()=>{
    ctx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
    ctx.filter=`brightness(${allFilters.brightness.value}${allFilters.brightness.unit})`;
    ctx.filter+=`blur(${allFilters.blur.value}${allFilters.blur.unit})`;
    ctx.filter+=`contrast(${allFilters.contrast.value}${allFilters.contrast.unit})`;
    ctx.filter+=`saturate(${allFilters.saturation.value}${allFilters.saturation.unit})`;   
    ctx.filter+=`hue-rotate(${allFilters.hueRotate.value}${allFilters.hueRotate.unit})`;
    ctx.filter+=`grayscale(${allFilters.grayscale.value}${allFilters.grayscale.unit})`;
    ctx.filter+=`sepia(${allFilters.sepia.value}${allFilters.sepia.unit})`;
    ctx.filter+=`opacity(${allFilters.opacity.value}${allFilters.opacity.unit})`;
    ctx.filter+=`invert(${allFilters.invert.value}${allFilters.invert.unit})`;
    ctx.drawImage(image,0,0);
}



//reset all apply filter
resetBtn.addEventListener('click',()=>{
    allFilters={
    brightness:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    blur:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    contrast:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    saturation:{
        min:0,
        max:200,
        value:100,
        unit:'%'
    },
    hueRotate:{
        min:0,
        max:360,
        value:0,
        unit:'deg'
    },
    grayscale:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    },
    sepia:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    },
    opacity:{
        min:0,  
        max:100,
        value:100,
        unit:'%'
    },
    invert:{
        min:0,
        max:100,
        value:0,
        unit:'%'
    }
    }
   applyFilters();
   filtersContainer.innerHTML='';
   createFilters();
})

//download filter image

downloadBtn.addEventListener('click',()=>{
    let link=document.createElement('a');
    link.download='edited-image.png';
    link.href=imageCanvas.toDataURL();
    link.click();
})




const filterPresets = {
    normal: {
        brightness: 100,
        blur: 0,
        contrast: 100,
        saturation: 100,
        hueRotate: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 110,
        blur: 0,
        contrast: 140,
        saturation: 130,
        hueRotate: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 105,
        blur: 1,
        contrast: 90,
        saturation: 80,
        hueRotate: -10,
        grayscale: 10,
        sepia: 35,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 95,
        blur: 1,
        contrast: 85,
        saturation: 70,
        hueRotate: 0,
        grayscale: 20,
        sepia: 50,
        opacity: 100,
        invert: 0
    },

    blackAndWhite: {
        brightness: 100,
        blur: 0,
        contrast: 120,
        saturation: 0,
        hueRotate: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 105,
        blur: 0,
        contrast: 125,
        saturation: 110,
        hueRotate: -5,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 110,
        blur: 0,
        contrast: 80,
        saturation: 75,
        hueRotate: 0,
        grayscale: 5,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightness: 100,
        blur: 0,
        contrast: 110,
        saturation: 105,
        hueRotate: -15,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 105,
        blur: 0,
        contrast: 110,
        saturation: 120,
        hueRotate: 10,
        grayscale: 0,
        sepia: 15,
        opacity: 100,
        invert: 0
    },
    soft: {
        brightness: 108,
        blur: 0,
        contrast: 90,
        saturation: 95,
        hueRotate: 0,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    vivid: {
        brightness: 110,
        blur: 0,
        contrast: 130,
        saturation: 150,
        hueRotate: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    moody: {
        brightness: 90,
        blur: 0,
        contrast: 140,
        saturation: 85,
        hueRotate: -10,
        grayscale: 10,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    noir: {
        brightness: 85,
        blur: 0,
        contrast: 160,
        saturation: 0,
        hueRotate: 0,
        grayscale: 100,
        sepia: 10,
        opacity: 100,
        invert: 0
    },
    goldenHour: {
        brightness: 112,
        blur: 0,
        contrast: 110,
        saturation: 125,
        hueRotate: 12,
        grayscale: 0,
        sepia: 18,
        opacity: 100,
        invert: 0
    },

    pastel: {
        brightness: 115,
        blur: 0,
        contrast: 80,
        saturation: 90,
        hueRotate: 5,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },
    matte: {
        brightness: 105,
        blur: 0,
        contrast: 85,
        saturation: 95,
        hueRotate: 0,
        grayscale: 5,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    cyberpunk: {
        brightness: 110,
        blur: 0,
        contrast: 145,
        saturation: 160,
        hueRotate: -25,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
     retroPop: {
        brightness: 105,
        blur: 1,
        contrast: 120,
        saturation: 140,
        hueRotate: 15,
        grayscale: 0,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    dreamy: {
        brightness: 112,
        blur: 2,
        contrast: 85,
        saturation: 105,
        hueRotate: 0,
        grayscale: 0,
        sepia: 8,
        opacity: 100,
        invert: 0
    },
     horror: {
        brightness: 70,
        blur: 0,
        contrast: 170,
        saturation: 40,
        hueRotate: -40,
        grayscale: 30,
        sepia: 0,
        opacity: 100,
        invert: 5
    },

    bleach: {
        brightness: 120,
        blur: 0,
        contrast: 75,
        saturation: 60,
        hueRotate: 0,
        grayscale: 10,
        sepia: 5,
        opacity: 100,
        invert: 0
    }
};


Object.keys(filterPresets).forEach(keys=>{
    let presetBtn=document.createElement('button');
    presetBtn.classList.add('btn');
    presetBtn.setAttribute("id","pr")
    presetBtn.innerText=keys.charAt(0).toUpperCase()+keys.slice(1);
    presetsContainer.appendChild(presetBtn);
    presetBtn.addEventListener('click',()=>{
        const preset=filterPresets[keys];
        Object.keys(preset).forEach(filterName=>{
            allFilters[filterName].value=preset[filterName];
            applyFilters();
            filtersContainer.innerHTML='';
            createFilters();
        })
    })
})



