// validate name
  validatename=function(){
	   var n=document.getElementById("nm").value;
	   var ptag=document.getElementById("nmerr");
       var flag=true;
       
		if(n.trim().length<=0)
		{
					ptag.innerHTML="Name cannot be blank!";
					flag=false;
					
				
	    }
         else if(n.length>6)
		{
					
					for(var i=0;i<n.length;i++)
					{
						if(!(n.charCodeAt(i)>=65 && n.charCodeAt(i)<=90) && !(n.charCodeAt(i)>=97 && n.charCodeAt(i)<=122) && !(n.charCodeAt(i)==32))
						{
							ptag.innerHTML="Name should contain only alphabets!";
							flag= false;
							
							
						}
					}
					
					
		}
        else if(n.length<6)
		{
					ptag.innerHTML="Length should be greater than 6!";
						flag= false;
					
						
		}
				
		
		
		else 
		{
			
			//alert(document.getElementById("nmerr").innerHTML)
			//document.getElementById("nmerr").innerHTML="";
			//ptag.innerHTML="";
			flag= true;
		    
	    }
         if(flag==true){
	      //alert(document.getElementById("nmerr").innerHTML)
		  ptag.innerHTML="";

}
        
        return flag;
		
					
	}
				
  function validateGender(){
				var g = document.getElementById("gender").value;
                var gtag=document.getElementById("gerr");
			 //	if(g == null || g==""){
				if(g.trim().length<=0){
					gtag.innerHTML="Gender is mandatory field!";
	    
	                       return false;}
                    gtag.innerHTML="";
					return true;
				}
				
  function validateAge(){
				var a = document.getElementById("age").value;
				var atag=document.getElementById("aerr");
				var flag=true;
				//if(a== null || a==""){
					if(a.trim().length<=0)
					{
					atag.innerHTML="Age is mandatory field!";
	                flag= false;
                    }
                    else if(a<18 || a>60)
                    {
                    atag.innerHTML="Age cannot be less than 18 and greater than 60!";
	                flag= false;
                    }
                    else
                    {
					flag= true;
					}
					if(flag==true)
					{
					atag.innerHTML="";
					}
					
					return flag;
				}
	function validatePref(){
				var pref = document.getElementByName("preference").value;
				var preftag=document.getElementById("perr");
				var cnt=0;
				for(var i=0;i<pref.length;i++)
	            {
				if(pref[i].checked)
				cnt++;}
				if(cnt==0){
					preftag.innerHTML="Preference is mandatory field!";
	    
	                       return false;}
                    preftag.innerHTML="";
					return true;
				}
                               
function display(){
	   var name=document.getElementById("nm").value;
	   var gender=document.getElementById("gender").value;
       var age=document.getElementById("age").value;
      
       var pr="";
    
      if(document.getElementById("covaxin").checked)
{
	pr=document.getElementById("covaxin").value;
	
}
     else if(document.getElementById("covishield").checked)
{
pr=document.getElementById("covishield").value;
}
s="<table border='2' bgcolor='CCFFFF'><tr><th>Name</th><th>Gender</th><th>Age</th><th>Preference</th></tr>"
	s+="<tr>";
	s+="<td>"+name+"</td><td>"+gender+"</td><td>"+age+"</td><td>"+pr+"</td>";
	s+="</tr>";
     s+="</table>";
	  //alert(str);
	  document.getElementById("mydata").innerHTML=s;
	  // document.getElementById("mydata").innerHTML+="Hello!	"+name+"	Gender: "+gender+"	Age: "+age+"	Preference:"+p;  
   }
 
			
   //vlaidation for all fields
   function validateData(){
	   var nmflag=validatename();
	   var gflag=validateGender();
       var aflag=validateAge();

	   if(nmflag && gflag&& aflag){
		 display();
	     getData();
         displayUrl();
         
	   }
	   return false;
   }