import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable, map } from "rxjs";
import * as CryptoJS from "crypto-js";

@Injectable()
export class CryptoInterceptor implements NestInterceptor {
  private readonly SECRET_KEY = "simple-demo-key-32chars";

  intercept(
    context: ExecutionContext,
    next: CallHandler
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();

    // 🔓 Decrypt incoming payload
    if (request.body?.payload) {
      try {
        const bytes = CryptoJS.AES.decrypt(
          request.body.payload,
          this.SECRET_KEY
        );
        request.body = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      } catch (err) {
        throw new Error("Invalid encrypted payload");
      }
    }

    return next.handle().pipe(
      map((data) => {
        // 🔐 Encrypt outgoing response
        if (!data) return data;

        return {
          payload: CryptoJS.AES.encrypt(
            JSON.stringify(data),
            this.SECRET_KEY
          ).toString(),
        };
      })
    );
  }
}
