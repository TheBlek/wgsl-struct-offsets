import { WgslReflect } from './wgsl_reflect.module.js';

// Test valid matrix forms
const testCode = `
struct MyStruct {
    a: mat3x3<f32>,
    b: mat3x3f,
    c: mat2x2h,
}
`;

console.log("Testing valid matrix forms:");
try {
    const reflect = new WgslReflect(testCode);
    console.log("Structs found:", reflect.structs.length);
    reflect.structs.forEach(s => {
        console.log(`\nStruct ${s.name}:`);
        console.log(`  align: ${s.align}, size: ${s.size}`);
        console.log("  Members:");
        s.members.forEach(m => {
            console.log(`    ${m.name}: offset=${m.offset}, align=${m.align}, size=${m.size}, type=${m.type?.name}`);
        });
    });
} catch (e) {
    console.error("Error:", e.message);
}
