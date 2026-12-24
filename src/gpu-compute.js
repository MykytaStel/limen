export async function computeSquares(values){
 if(!navigator.gpu)return {backend:'CPU',values:Float32Array.from(values,x=>x*x)};
 const adapter=await navigator.gpu.requestAdapter();if(!adapter)return {backend:'CPU',values:Float32Array.from(values,x=>x*x)};
 const device=await adapter.requestDevice();const input=Float32Array.from(values);if(!input.length){device.destroy();return {backend:'WebGPU',values:input};}
 try{
 const size=input.byteLength;
 const buffer=device.createBuffer({size,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});
 const read=device.createBuffer({size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
 device.queue.writeBuffer(buffer,0,input);
 const module=device.createShaderModule({code:'@group(0) @binding(0) var<storage,read_write> data: array<f32>; @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3<u32>) { if(id.x < arrayLength(&data)){data[id.x] = data[id.x]*data[id.x];}}'});
 const pipeline=await device.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint:'main'}});
 const bind=device.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer}}]});
 const encoder=device.createCommandEncoder(),pass=encoder.beginComputePass();pass.setPipeline(pipeline);pass.setBindGroup(0,bind);pass.dispatchWorkgroups(Math.ceil(input.length/64));pass.end();encoder.copyBufferToBuffer(buffer,0,read,0,size);device.queue.submit([encoder.finish()]);await read.mapAsync(GPUMapMode.READ);
 const result=new Float32Array(read.getMappedRange().slice(0));read.unmap();return {backend:'WebGPU',values:result};
 }finally{device.destroy();}
}
export function mountCompute(root){const button=document.createElement('button'),out=document.createElement('output');button.textContent='Run compute verification';root.append(button,out);button.onclick=async()=>{button.disabled=true;try{const input=Float32Array.from({length:4096},(_,i)=>i/4096);const start=performance.now();const result=await computeSquares(input);const error=result.values.reduce((m,v,i)=>Math.max(m,Math.abs(v-input[i]*input[i])),0);out.textContent=result.backend+' / '+(performance.now()-start).toFixed(2)+' ms end-to-end / max error '+error.toExponential(2);}catch(e){out.textContent='Compute failed: '+e.message;}finally{button.disabled=false;}};}
