let logged;

logged = "hogehoge";

function sendAnalytics(data: string) {
  console.log(data);
  logged = true;
  logged = "10";
}

sendAnalytics("The data");
