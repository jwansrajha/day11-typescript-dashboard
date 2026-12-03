# Day 11 · أساسيات TypeScript

مشروع مستقل ضمن التدريب، مبني على لوحة الطلاب من Day 10. يوضّح كيف نستخدم `interface` لبيانات الطالب، و`type` لحالته، و`class` لسلوك الواجهة.

1. شغّلي PostgreSQL، وأنشئي قاعدة `student_demo` إذا ما كانت موجودة. إعدادات الاتصال موجودة في `student-backend/src/main/resources/application.properties`. مرّري اسم المستخدم وكلمة السر عبر `DB_USER` و`DB_PASSWORD`، بدون إدخالهم في Git.
2. للباك إند، من مجلد `student-backend` شغّلي `./mvnw spring-boot:run` باستخدام Java 21 أو أحدث. البورت: `8084`.
3. للواجهة، من مجلد `student-frontend` شغّلي `npm ci` وبعدها `npm start`. افتحي http://localhost:4210.
