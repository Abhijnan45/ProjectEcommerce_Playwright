import {test , expect , request} from '@playwright/test';
test('apiprac',async ({request})=>
{
    const req =await request.get('https://api.demoblaze.com/entries');
    const req2 = await req.json();
    console.log(req2.Items[0].title);

})

test.only('post call',async({request})=>
{
    const req = await request.post("https://restful-booker.herokuapp.com/booking",
        {
           headers: {
  "Content-Type": "application/json"
},
data:
{
    "firstname" : "ert",
    "lastname" : "Black",
    "totalprice" : 131,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
        }
    )
    const req2 = await req.json();
    console.log(req2);
    expect(req.status()).toBe(200);
     expect(req.statusText()).toBe('OK');
     expect(req.ok()).toBeTruthy();
     expect(req2.booking).toMatchObject(
        {
           
    "firstname" : "ert",
    "lastname" : "Black",
    "totalprice" : 131,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
} 
        
     )
     expect(req2.booking.additionalneeds).toEqual("Breakfast");
})