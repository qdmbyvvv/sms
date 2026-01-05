import { Injectable } from "@nestjs/common";
import axios from "axios";
import FormData from "form-data";

@Injectable()
export class SmsService {
  async sendOtp(phone_number:string) {
    let data = new FormData();
    data.append("mobile_phone", phone_number);
    data.append("message", "Bu Eskiz dan test");
    data.append("from", "4546");

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://notify.eskiz.uz/api/message/sms/send",
      headers: {
        authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NzAyMDkxMzAsImlhdCI6MTc2NzYxNzEzMCwicm9sZSI6InRlc3QiLCJzaWduIjoiOWJmNWQwOGM5YzJlNTNkOTI0ZTY2OWE2NmYwN2U2YzM0ZDJmMjI0MTgwY2UzYmM5N2Y1ZDZkN2VhNTdkMDA5MyIsInN1YiI6IjEzOTI1In0.wIHOXMzBb23GYKWtUl6kzx_wdfq4iJABZ_J15vscGno"
      },
      data: data,
    };

    axios(config)
      .then(function (response) {
        console.log(JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log(error);
      });
  }
}
