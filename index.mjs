import { makeAutoObservable } from "mobx";

class ChessRequest {
  _updatedAt = new Date();

  constructor() {
    makeAutoObservable(this);
  }
}

function inspectRequest(req) {
  // In Local Variables, expand req and click Invoke getter beside _updatedAt.
  debugger;

  console.log("runtime access ok:", req._updatedAt);
  const desc = Object.getOwnPropertyDescriptor(req, "_updatedAt");
  console.log("descriptor.get.call(req) ok:", desc.get.call(req));
}

inspectRequest(new ChessRequest());
