// Simple, robust: read entire stdin, split on the literal token lines.
#include <EGL/egl.h>
#include <GLES2/gl2.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compile(const char* src, GLenum type, char* log, int logsz){
  GLuint s = glCreateShader(type);
  glShaderSource(s, 1, &src, NULL);
  glCompileShader(s);
  GLint ok=0; glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
  if(!ok){ GLint l=0; glGetShaderiv(s, GL_INFO_LOG_LENGTH, &l); if(l>logsz)l=logsz; glGetShaderInfoLog(s, l, NULL, log); }
  return ok;
}
int main(){
  EGLDisplay d = eglGetDisplay(EGL_DEFAULT_DISPLAY); EGLint mj,mn;
  if(!eglInitialize(d,&mj,&mn)){ printf("EGL_FAIL\n"); return 1; }
  EGLint ca[]={EGL_SURFACE_TYPE,EGL_PBUFFER_BIT,EGL_RENDERABLE_TYPE,EGL_OPENGL_ES3_BIT,EGL_NONE};
  EGLConfig cfg; EGLint n; eglChooseConfig(d,ca,&cfg,1,&n);
  EGLint pb[]={EGL_WIDTH,64,EGL_HEIGHT,64,EGL_NONE};
  EGLSurface s=eglCreatePbufferSurface(d,cfg,pb);
  EGLint cta[]={EGL_CONTEXT_CLIENT_VERSION,3,EGL_NONE};
  EGLContext c=eglCreateContext(d,cfg,EGL_NO_CONTEXT,cta);
  if(!eglMakeCurrent(d,s,s,c)){ printf("MAKECURRENT_FAIL\n"); return 1; }

  size_t cap=4<<20, len=0; char* buf=malloc(cap); size_t r;
  while((r=fread(buf+len,1,cap-len,stdin))>0){ len+=r; if(len+1>=cap){cap*=2; buf=realloc(buf,cap);} }
  buf[len]=0;

  // format: "###VERT <name>\n<source>\n###FRAG <name>\n<source>\n###END <name>\n"
  char* p = buf;
  while ((p = strstr(p, "###VERT "))){
    char name[256]="?"; sscanf(p+8, "%255s", name);
    char* vstart = strchr(p,'\n'); if(!vstart) break; vstart++;
    char* fmark = strstr(vstart, "###FRAG ");
    if(!fmark) break;
    char* fstart = strchr(fmark,'\n'); if(!fstart) break; fstart++;
    char* emark = strstr(fstart, "###END ");
    if(!emark) break;
    // fmark and emark point at their headers; trim the preceding newline so the
    // source blocks end exactly where they should
    char* fhdr = fmark;
    while (fhdr > vstart && (fhdr[-1] == '\n' || fhdr[-1] == '\r')) fhdr--;
    size_t vlen = fhdr - vstart;
    char* vsrc = strndup(vstart, vlen);
    char* ehdr = emark;
    while (ehdr > fstart && (ehdr[-1] == '\n' || ehdr[-1] == '\r')) ehdr--;
    size_t flen = ehdr - fstart;
    char* fsrc = strndup(fstart, flen);
    char logv[8192]="", logf[8192]="", logl[8192]="";
    int okv = compile(vsrc, GL_VERTEX_SHADER, logv, sizeof(logv));
    int okf = okv ? compile(fsrc, GL_FRAGMENT_SHADER, logf, sizeof(logf)) : 0;
    int okl = 0;
    if (okv && okf){
      GLuint v=glCreateShader(GL_VERTEX_SHADER); glShaderSource(v,1,(const char**)&vsrc,NULL); glCompileShader(v);
      GLuint f=glCreateShader(GL_FRAGMENT_SHADER); glShaderSource(f,1,(const char**)&fsrc,NULL); glCompileShader(f);
      GLuint pr=glCreateProgram(); glAttachShader(pr,v); glAttachShader(pr,f); glLinkProgram(pr);
      GLint st=0; glGetProgramiv(pr,GL_LINK_STATUS,&st); okl=st;
      if(!st){ GLint l=0; glGetProgramiv(pr,GL_INFO_LOG_LENGTH,&l); if(l>8192)l=8192; glGetProgramInfoLog(pr,l,NULL,logl);} }
    if (okv && okf && okl) printf("RESULT %s OK\n", name);
    else { printf("RESULT %s FAIL\n", name);
      if(!okv) printf("--VERTEX LOG--\n%s\n", logv);
      if(okv && !okf) printf("--FRAGMENT LOG--\n%s\n", logf);
      if(okv && okf && !okl) printf("--LINK LOG--\n%s\n", logl); }
    fflush(stdout);
    free(vsrc); free(fsrc);
    p = emark + 1;
  }
  printf("DONE\n");
  return 0;
}
