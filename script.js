body{
background:#111;
color:white;
font-family:Arial;
margin:20px;
}

h1{
text-align:center;
}

.upload-box{
display:flex;
flex-direction:column;
gap:10px;
max-width:400px;
margin:auto;
}

input,button{
padding:12px;
border:none;
border-radius:8px;
}

button{
background:#00b894;
color:white;
cursor:pointer;
font-size:16px;
}

button:hover{
background:#00d2a8;
}

#gallery{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:20px;
margin-top:30px;
}

.card{
background:#222;
padding:10px;
border-radius:10px;
}

.card img,
.card video{
width:100%;
border-radius:10px;
}

.delete{
margin-top:10px;
background:red;
width:100%;
}